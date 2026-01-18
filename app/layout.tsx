import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'KSYSTEM - 생산관리시스템',
  description: 'KSYSTEM Web Application',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  )
}
