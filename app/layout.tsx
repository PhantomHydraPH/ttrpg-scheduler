import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'TTRPG Scheduler',
  description: 'Schedule your TTRPG sessions with friends',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
