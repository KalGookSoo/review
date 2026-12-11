import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { fetchStaticContent } from '../../../lib/static-content'
import { sanitizeContent } from '../../../lib/sanitize-content'
import { StaticContentEnhancer } from '../../../lib/static-content-enhancer'
import '../../ss-blocks.css'

export const dynamic = 'force-dynamic'

type PageProps = { params: Promise<{ categoryId: string }> }

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = await fetchStaticContent((await params).categoryId)
  if (!page) return { title: '페이지를 찾을 수 없습니다', robots: { index: false } }
  return { title: `${page.category.name} | 모두의 리뷰`, description: page.category.description ?? undefined }
}

/** 정적 컨텐츠 카테고리: 게시글을 순서대로 이어 붙여 한 페이지로 보여 준다. */
export default async function StaticContentPage({ params }: PageProps) {
  const page = await fetchStaticContent((await params).categoryId)
  if (!page) notFound()
  return <main><header><Link className="brand" href="/">모두의 리뷰<span> REVIEW COMMUNITY</span></Link></header><article className="static-content"><h1>{page.category.name}</h1>{page.category.description && <p className="static-content-lead">{page.category.description}</p>}{page.articles.length === 0 ? <p className="static-content-empty">아직 준비 중인 페이지입니다.</p> : <StaticContentEnhancer>{page.articles.map((article) => <section key={article.id} className="ss-content" aria-label={article.title} dangerouslySetInnerHTML={{ __html: sanitizeContent(article.content ?? '') }} />)}</StaticContentEnhancer>}</article><footer><span>REVIEW COMMUNITY</span><span>나의 경험이 누군가의 기준이 되도록.</span></footer></main>
}
