import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '@/constants/nav'
import Container from '@/layouts/Container/Container'
import Logo from '@/components/common/Logo/Logo'
import NavbarActions from '@/components/navbar/NavbarActions/NavbarActions'
import MobileNavbar from '@/components/navbar/MobileNavbar/MobileNavbar'
import IconButton from '@/components/buttons/IconButton/IconButton'
import NavbarSearch from '@/components/navbar/NavbarSearch/NavbarSearch'
import { cn } from '@/utils/cn'

function NavbarMenu({ className, onNavigate }) {
  return (
    <nav aria-label="Main navigation" className={cn('flex items-center gap-1', className)}>
      {NAV_LINKS.map((link) => (
        <NavLink
          key={link.path}
          to={link.path}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'relative rounded-md px-3 py-1.5 text-nav-link transition-colors duration-150',
              isActive
                ? 'text-on-surface font-semibold'
                : 'text-on-surface-muted hover:text-on-surface'
            )
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  )
}

function Navbar({ forceVisible = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)
  const isInitialized = useRef(false)

  useEffect(() => {
    // Initialize lastScrollY to current position on mount
    lastScrollY.current = window.scrollY
    isInitialized.current = true

    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)

      // If forceVisible is true (admin routes), always keep navbar visible
      if (forceVisible) {
        setHidden(false)
        lastScrollY.current = y
        return
      }

      // Always show navbar when at or near top of page (≤ 120px)
      if (y <= 120) {
        setHidden(false)
        lastScrollY.current = y
        return
      }

      // Only hide when scrolling DOWN past 120px
      if (y > lastScrollY.current) {
        setHidden(true)
      } else {
        // Show when scrolling UP
        setHidden(false)
      }
      lastScrollY.current = y
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [forceVisible])

  // Ensure navbar is visible on initial load (handles page reload at scroll position)
  useEffect(() => {
    if (!isInitialized.current) return
    setHidden(false)
  }, [])

  // Also force visibility when forceVisible prop changes
  useEffect(() => {
    if (forceVisible) {
      setHidden(false)
    }
  }, [forceVisible])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 border-b transition-transform duration-300 ease-out will-change-transform',
          scrolled
            ? 'border-border bg-surface/95 backdrop-blur-xl shadow-card'
            : 'border-transparent bg-neutral/80 backdrop-blur-xl',
          hidden ? '-translate-y-full' : 'translate-y-0'
        )}
      >
        <Container className="flex h-14 items-center justify-between gap-4 md:h-[60px]">
          <div className="flex items-center gap-3">
            <IconButton
              label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </IconButton>
            <Logo />
          </div>

          <div className="hidden lg:flex lg:flex-1 lg:items-center lg:justify-center lg:px-8">
            <div className="group relative w-full max-w-[520px]">
              <NavbarSearch />
            </div>
          </div>

          <NavbarMenu className="hidden lg:flex" />
          <NavbarActions className="hidden md:flex" />
        </Container>

        {scrolled && (
          <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" aria-hidden="true" />
        )}
      </header>

      <MobileNavbar open={mobileOpen} onClose={() => setMobileOpen(false)} id="mobile-nav" />
    </>
  )
}

export default Navbar