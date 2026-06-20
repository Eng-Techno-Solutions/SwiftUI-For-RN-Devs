import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Topbar from './Topbar'
import Sidebar from './Sidebar'
import Footer from './Footer'

export default function Layout() {
  const [navOpen, setNavOpen] = useState(false)
  const location = useLocation()

  // Close the mobile drawer on navigation.
  useEffect(() => {
    setNavOpen(false)
  }, [location.pathname])

  // Close on Escape.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])

  return (
    <div className={navOpen ? 'nav-open' : undefined}>
      <Topbar onMenuToggle={() => setNavOpen((v) => !v)} />
      <div className="overlay" onClick={() => setNavOpen(false)} />
      <div className="layout">
        <Sidebar />
        <main className="content">
          <Outlet />
          <Footer />
        </main>
      </div>
    </div>
  )
}
