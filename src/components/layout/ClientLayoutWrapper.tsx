'use client'

import { usePathname } from 'next/navigation'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')

  return (
    <MotionConfig reducedMotion="user">
      {!isAdmin && <Navbar />}
      <main className={`flex-grow ${!isAdmin ? 'pt-28' : ''}`}>
        {children}
      </main>
      {!isAdmin && <Footer />}
    </MotionConfig>
  )
}
