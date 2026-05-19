import type { Metadata } from 'next'
import dynamic from 'next/dynamic'
import './globals.css'

const ClientLayout = dynamic(() => import('./client-layout').then(mod => mod.ClientLayout), {
  ssr: false,
})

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
        <ClientLayout>
          {children}
        </ClientLayout>
      </body>
    </html>
  )
}
