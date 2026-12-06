import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import teamBanner from '../../../assets/teams/RoboNatick banner with teams.png'
import { navigation } from '../../app/navigation'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const menuToggleRef = useRef<HTMLButtonElement>(null)

  function closeMenu(event?: MouseEvent<HTMLAnchorElement>) {
    setMenuOpen(false)
    if (event?.detail === 0 && window.matchMedia('(max-width: 700px)').matches) {
      window.requestAnimationFrame(() => menuToggleRef.current?.focus())
    }
  }

  useEffect(() => {
    const updateScrollState = () => {
      const scrolled = window.scrollY > 24
      setIsScrolled((current) => (current === scrolled ? current : scrolled))
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  return (
    <header className={`site-header${isScrolled ? ' site-header-scrolled' : ''}`}>
      <div className="container header-inner">
        <a
          className="brand"
          href="#home"
          aria-label="RoboNatick home"
          onClick={() => setMenuOpen(false)}
        >
          <img src={teamBanner} alt="RoboNatick teams 3737, 5436, and 6032" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          ref={menuToggleRef}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          className={`primary-nav${menuOpen ? ' primary-nav-open' : ''}`}
          id="primary-navigation"
          aria-label="Primary navigation"
        >
          {navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={closeMenu}>
              {item.label}
            </a>
          ))}
          <a className="nav-cta" href="#involved" onClick={closeMenu}>
            Join the effort <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </nav>
      </div>
    </header>
  )
}
