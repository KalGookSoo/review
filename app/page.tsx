import { cookies } from 'next/headers'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { apiBase, siteDomain } from '../lib/config'

export const dynamic = 'force-dynamic'
export default async function Home({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams
  let site: { id: string; name: string; description?: string } | null = null
  try {
    const response = await fetch(`${apiBase}/sites/by-domain/${encodeURIComponent(siteDomain)}`, { cache: 'no-store' })
    if (response.ok) site = await response.json()
  } catch { /* 사이트 API 연결 실패는 화면에 안내한다. */ }
  const cookieStore = await cookies()
  const accessToken = cookieStore.get('SEESAW_ACCESS_TOKEN')?.value
  let signedIn = false
  if (accessToken && site?.id) {
    try {
      const payload = JSON.parse(Buffer.from(accessToken.split('.')[1], 'base64url').toString()) as { siteId?: string; purpose?: string }
      signedIn = payload.purpose === 'WEB' && payload.siteId === site.id && (await fetch(`${apiBase}/me`, { headers: { Authorization: `Bearer ${accessToken}` }, cache: 'no-store' })).ok
    } catch { /* 인증을 확인할 수 없으면 로그인 안내를 표시한다. */ }
  }
  if (!signedIn && !error && site?.id) {
    const refreshToken = cookieStore.get('SEESAW_REFRESH_TOKEN')?.value
    if (refreshToken) {
      let sameSite = false
      try {
        const payload = JSON.parse(Buffer.from(refreshToken.split('.')[1], 'base64url').toString()) as { siteId?: string; purpose?: string }
        sameSite = payload.purpose === 'WEB' && payload.siteId === site.id
      } catch { /* 형식이 올바르지 않은 토큰은 갱신하지 않는다. */ }
      if (sameSite) redirect('/auth/refresh')
    }
  }
  return <main><header><Link className="brand" href="/">모두의 리뷰<span> REVIEW COMMUNITY</span></Link>{signedIn ? <form action="/auth/sign-out" method="post"><button className="quiet">로그아웃</button></form> : <a className="button" href="/auth/naver">네이버로 시작하기 <span>↗</span></a>}</header><section className="hero"><p className="eyebrow">EVERYDAY, HONESTLY REVIEWED</p><h1>경험이 모여<br /><em>좋은 선택이 됩니다.</em></h1><p>{site?.description || '음식부터 전자기기까지, 직접 경험한 이야기를 나누는 리뷰 커뮤니티'}</p>{!site && <p className="notice">사이트 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</p>}{error && <p className="error" role="alert">{error === 'config' ? '네이버 로그인 설정을 확인해 주세요.' : error === 'site' ? '사이트 정보를 확인할 수 없습니다.' : '로그인을 완료하지 못했습니다. 다시 시도해 주세요.'}</p>}{signedIn ? <div className="status">✓ 로그인되어 있습니다.</div> : <a className="button naver" href="/auth/naver"><strong>N</strong> 네이버로 시작하기 <span>→</span></a>}</section><footer><span>REVIEW COMMUNITY</span><span>나의 경험이 누군가의 기준이 되도록.</span></footer></main>
}
