import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: '모두의 리뷰', description: '직접 경험한 이야기를 나누는 리뷰 커뮤니티' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>
}
