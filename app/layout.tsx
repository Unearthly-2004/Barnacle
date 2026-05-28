import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'BARNACLE — GitHub Security Agent',
  description: 'Personal GitHub Supply Chain Security Agent. Powered by Coral SQL.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
