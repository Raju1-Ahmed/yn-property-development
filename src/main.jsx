import { StrictMode, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link } from 'react-router-dom'
import logo from './assets/yn-property-development logo.png'
import heroImage from './assets/04_Construction/Construction_05_Completed_Modern_Home.png'
import './styles.css'

const services = [
  { label: 'Design', path: '/services/design' },
  { label: 'Demolition', path: '/services/demolition' },
  { label: 'Civil Works', path: '/services/civil-works' },
  { label: 'Construction', path: '/services/construction' },
  { label: 'Property Sales', path: '/services/property-sales' },
]

function BrandMark() {
  return <img className="brand-mark" src={logo} alt="" />
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdownRef = useRef(null)

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [])

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false)
        setMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    setServicesOpen(false)
  }

  return (
    <header className="site-header">
      <div className="header-shell">
        <Link className="brand" to="/" onClick={closeMenu} aria-label="YN Property Development home">
          <BrandMark />
          <span className="brand__name">
            <strong>YN</strong>
            <span>PROPERTY DEVELOPMENT</span>
          </span>
        </Link>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>

          <div className="nav-dropdown" ref={dropdownRef}>
            <button
              className="nav-dropdown__trigger"
              type="button"
              aria-expanded={servicesOpen}
              onClick={() => setServicesOpen((current) => !current)}
            >
              Services <span className="chevron" aria-hidden="true">⌄</span>
            </button>
            <div className={`nav-dropdown__menu${servicesOpen ? ' is-open' : ''}`}>
              {services.map((service) => (
                <Link key={service.path} to={service.path} tabIndex={servicesOpen ? 0 : -1} onClick={closeMenu}>
                  <span>{service.label}</span>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
            </div>
          </div>

          <Link to="/process" onClick={closeMenu}>Our Process</Link>
          <Link to="/projects" onClick={closeMenu}>Projects</Link>
          <Link to="/contact" onClick={closeMenu}>Contact Us</Link>
          <Link className="header-cta" to="/contact" onClick={closeMenu}>
            Discuss Your Project <span aria-hidden="true">↗</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

function HeroSection() {
  return (
    <main>
      <section className="hero" aria-labelledby="hero-title">
        <img
          className="hero__image"
          src={heroImage}
          alt="Modern residential property surrounded by landscaped greenery"
        />
        <div className="hero__overlay" />
        <div className="hero__content">
          <p className="eyebrow hero__eyebrow">PROPERTY DEVELOPMENT · SOUTH EAST QUEENSLAND</p>
          <h1 id="hero-title">We design. We demolish. We do the civil works. We build. We sell. All in-house.</h1>
          <p className="hero__description">
            YN Property Development is your one-stop shop for property development in South East Queensland. From your first idea for a block of land to the sale of the finished property, our team delivers every stage in-house. You have one point of contact throughout the project, and the people designing, preparing, building and selling your development work together from the start.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/contact">
              Discuss Your Project <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button button--secondary" to="/services">
              Explore Our Services <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className="hero__scroll" aria-hidden="true">
          <span />
          Scroll to explore
        </div>
      </section>
    </main>
  )
}

function App() {
  return (
    <>
      <Header />
      <HeroSection />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
