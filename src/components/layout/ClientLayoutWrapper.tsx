'use client'

import { usePathname } from 'next/navigation'
import { Navbar } from './Navbar'
import { Footer } from './Footer'

export function ClientLayoutWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')

  return (
    <>
      {!isAdmin && <Navbar />}
      <main className={`flex-grow ${!isAdmin ? 'pt-28' : ''}`}>
        {children}
      </main>
      {!isAdmin && <Footer />}
    </>
  )
}
