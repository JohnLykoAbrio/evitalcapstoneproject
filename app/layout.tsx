import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'eVital — Self-Service Health Check-Up Kiosk',
  description: 'A smarter way for communities to monitor health. A self-service health check-up kiosk designed to make basic health monitoring more accessible.',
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
