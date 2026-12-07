import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { Footer } from './Footer'
import { PageTransition } from './PageTransition'

export function Layout() {
  const location = useLocation()
  const [transitioning, setTransitioning] = useState(false)
  const isFirst = useRef(true)

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false
      window.scrollTo(0, 0)
      return
    }

    setTransitioning(true)
    const timer = window.setTimeout(() => setTransitioning(false), 650)
    window.scrollTo(0, 0)
    return () => {
      window.clearTimeout(timer)
      setTransitioning(false)
    }
  }, [location.pathname])

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--bg)] text-[var(--text)]">
      <PageTransition visible={transitioning} />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
