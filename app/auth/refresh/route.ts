import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import { apiBase, siteDomain } from '../../../lib/config'

export async function GET(request: Request) {
  const fail = () => NextResponse.redirect(new URL('/?error=session', request.url))
  const refreshToken = (await cookies()).get('SEESAW_REFRESH_TOKEN')?.value
  if (!refreshToken) return fail()
  try {
    const claims = JSON.parse(Buffer.from(refreshToken.split('.')[1], 'base64url').toString()) as { siteId?: string; purpose?: string }
    const siteResponse = await fetch(`${apiBase}/sites/by-domain/${encodeURIComponent(siteDomain)}`, { cache: 'no-store' })
    if (!siteResponse.ok) return fail()
    const site = await siteResponse.json() as { id?: string }
    if (claims.purpose !== 'WEB' || !site.id || claims.siteId !== site.id) return fail()
    const upstream = await fetch(`${apiBase}/token/refresh`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ refreshToken }), cache: 'no-store' })
    if (!upstream.ok) return fail()
    const response = NextResponse.redirect(new URL('/', request.url))
    upstream.headers.getSetCookie().forEach((cookie) => response.headers.append('set-cookie', cookie))
    return response
  } catch { return fail() }
}
