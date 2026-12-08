import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { apiBase, siteDomain } from '../../../lib/config'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const code = url.searchParams.get('code')
  const state = url.searchParams.get('state')
  const expected = (await cookies()).get('review_oauth_state')?.value
  const finish = (error: string) => { const result = NextResponse.redirect(new URL(`/?error=${error}`, request.url)); result.cookies.set('review_oauth_state', '', { path: '/', maxAge: 0 }); return result }
  if (!code || !state || !expected || state !== expected) return finish('auth')
  const { NEXT_PUBLIC_NAVER_CLIENT_ID: clientId, NAVER_CLIENT_SECRET: clientSecret, NEXT_PUBLIC_NAVER_REDIRECT_URI: redirectUri } = process.env
  if (!clientId || !clientSecret || !redirectUri) return finish('config')
  try {
    const siteResponse = await fetch(`${apiBase}/sites/by-domain/${encodeURIComponent(siteDomain)}`, { cache: 'no-store' })
    if (!siteResponse.ok) return finish('site')
    const site = await siteResponse.json() as { id?: string }
    if (!site.id) return finish('site')
    const tokenParams = new URLSearchParams({ grant_type: 'authorization_code', client_id: clientId, client_secret: clientSecret, code, state, redirect_uri: redirectUri })
    const tokenResponse = await fetch('https://nid.naver.com/oauth2.0/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: tokenParams, cache: 'no-store' })
    const token = await tokenResponse.json() as { access_token?: string }
    if (!tokenResponse.ok || !token.access_token) return finish('auth')
    const authResponse = await fetch(`${apiBase}/oauth2/naver/token`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ accessToken: token.access_token, siteId: site.id }), cache: 'no-store' })
    if (!authResponse.ok) return finish('auth')
    const result = NextResponse.redirect(new URL('/', request.url))
    result.cookies.set('review_oauth_state', '', { path: '/', maxAge: 0 })
    authResponse.headers.getSetCookie().forEach((cookie) => result.headers.append('set-cookie', cookie))
    return result
  } catch { return finish('auth') }
}
