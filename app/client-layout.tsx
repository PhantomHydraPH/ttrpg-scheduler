'use client'

import { ThemeProvider, CssBaseline } from '@mui/material'
import { darkTheme } from './src/themes/dark'

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  )
}
