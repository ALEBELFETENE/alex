import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' }
]

const accentThemes = [
  { key: 'ocean', label: 'Ocean' },
  { key: 'sunset', label: 'Sunset' },
  { key: 'forest', label: 'Forest' }
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState(() => {
    const stored = localStorage.getItem('portfolio-theme')
    return stored || 'ocean'
  })

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return (
    <header className="site-header">
      <div className="container header-row">
        <NavLink to="/" className="brand">
          <span className="brand-mark">AF</span>
          <span className="brand-text">Alebel Portfolio</span>
        </NavLink>

        <nav className="site-nav">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="theme-switch" aria-label="Accent Theme">
          {accentThemes.map((item) => (
            <button
              key={item.key}
              type="button"
              className={theme === item.key ? 'theme-dot theme-dot-active' : 'theme-dot'}
              data-theme-dot={item.key}
              onClick={() => setTheme(item.key)}
              aria-pressed={theme === item.key}
              aria-label={item.label}
              title={item.label}
            />
          ))}
        </div>

        <button
          type="button"
          className={mobileOpen ? 'menu-toggle menu-toggle-open' : 'menu-toggle'}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={mobileOpen ? 'mobile-nav-panel mobile-nav-open' : 'mobile-nav-panel'}>
        <div className="container mobile-nav-inner">
          <div className="theme-switch theme-switch-mobile" aria-label="Accent Theme">
            {accentThemes.map((item) => (
              <button
                key={item.key}
                type="button"
                className={theme === item.key ? 'theme-dot theme-dot-active' : 'theme-dot'}
                data-theme-dot={item.key}
                onClick={() => setTheme(item.key)}
                aria-pressed={theme === item.key}
                aria-label={item.label}
                title={item.label}
              />
            ))}
          </div>

          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'mobile-nav-link mobile-nav-link-active' : 'mobile-nav-link'
              }
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>
      </div>

      <button
        type="button"
        aria-label="Close navigation"
        className={mobileOpen ? 'mobile-nav-backdrop mobile-nav-backdrop-open' : 'mobile-nav-backdrop'}
        onClick={() => setMobileOpen(false)}
      />
    </header>
  )
}
