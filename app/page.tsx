'use client'

import { AppRouter } from './app-router'
import dynamic from 'next/dynamic'

// Dynamically import to avoid SSR issues
const App = dynamic(() => Promise.resolve(AppRouter), {
  ssr: false,
})

export default function Page() {
  return <App />
}
