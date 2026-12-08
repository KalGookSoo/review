import { randomBytes } from 'node:crypto'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const clientId = process.env.NEXT_PUBLIC_NAVER_CLIENT_ID
  const redirectUri = process.env.NEXT_PUBLIC_NAVER_REDIRECT_URI
  if (!clientId || !redirectUri || !process.env.NAVER_CLIENT_SECRET) return NextResponse.redirect(new URL('/?error=config', request.url))
  const state = randomBytes(32).toString('hex')
  const params = new URLSearchParams({ response_type: 'code', client_id: clientId, redirect_uri: redirectUri, state })
  const response = NextResponse.redirect(`https://nid.naver.com/oauth2.0/authorize?${params}`)
  response.cookies.set('review_oauth_state', state, { httpOnly: true, secure: new URL(request.url).protocol === 'https:', sameSite: 'lax', path: '/', maxAge: 600 })
  return response
}
