// app/layout.tsx
import './globals.css'
import { ReactNode } from 'react'

// Optional metadata
export const metadata = {
  title: 'Dashboard App',
  description: 'A modern Next.js dashboard with Tailwind',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-background text-foreground min-h-screen">
        {children}
      </body>
    </html>
  )
}

