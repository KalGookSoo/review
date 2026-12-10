import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '../../../components/static-page/static-page.css'
import { StaticPageEnhancer } from '../../../components/static-page/static-page-enhancer'
import { fetchStaticPage } from '../../../lib/static-page'

export const dynamic = 'force-dynamic'

type PageProps = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = await fetchStaticPage((await params).slug)
  if (!page) return { title: '페이지를 찾을 수 없습니다', robots: { index: false } }
  const description = page.metaDescription ?? undefined
  return {
    title: page.title,
    description,
    alternates: { canonical: `/pages/${page.slug}` },
    openGraph: { type: 'website', title: page.title, description, url: `/pages/${page.slug}`, images: page.ogImageUrl ? [page.ogImageUrl] : undefined }
  }
}

/** 콘솔 블록 편집기로 게시한 정적 페이지 */
export default async function StaticPage({ params }: PageProps) {
  const page = await fetchStaticPage((await params).slug)
  if (!page) notFound()
  return <main><header><Link className="brand" href="/">모두의 리뷰<span> REVIEW COMMUNITY</span></Link></header><article className="static-page"><h1>{page.title}</h1><StaticPageEnhancer className="ss-page" html={page.html} /></article><footer><span>REVIEW COMMUNITY</span><span>나의 경험이 누군가의 기준이 되도록.</span></footer></main>
}
