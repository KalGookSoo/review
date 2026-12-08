import { NextResponse } from 'next/server'
export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL('/', request.url), 303)
  for (const name of ['SEESAW_ACCESS_TOKEN', 'SEESAW_REFRESH_TOKEN']) response.cookies.set(name, '', { path: '/', maxAge: 0 })
  return response
}
