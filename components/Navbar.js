import { useState, useEffect } from 'react'
import Image from 'next/image'
import Icon from './Icon'

const LINKS = [
  { href: '#services', label: "Xizmatlar" },
  { href: '#process',  label: 'Jarayon' },
  { href: '#team',     label: 'Jamoa' },
  { href: '#cases',    label: 'Kases' },
  { href: '#faq',      label: 'FAQ' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      <nav className={`nav-root${scrolled ? ' nav-scrolled' : ''}`}>
        <div className="container nav-inner">
          {/* Logo */}
          <a href="/" className="nav-logo">
            <Image src="/images/logo.png" alt="Master Expert" width={46} height={38} style={{ objectFit: 'contain' }} priority />
            <div className="nav-wordmark">
              <span className="nav-brand">MASTER EXPERT</span>
              <span className="nav-sub">Baholash kompaniyasi</span>
            </div>
          </a>

          {/* Desktop links */}
          <div className="nav-links hide-mob">
            {LINKS.map(l => <a key={l.href} href={l.href} className="nav-link">{l.label}</a>)}
          </div>

          {/* Desktop CTAs */}
          <div className="nav-ctas hide-mob">
            <a href="tel:+998900000000" className="btn btn-ghost-w btn-sm">
              <Icon name="phone" size={14}/> +998 90 000-00-00
            </a>
            <a href="#contact" className="btn btn-accent btn-sm">Bepul maslahat</a>
          </div>

          {/* Burger */}
          <button className="burger show-mob" onClick={() => setOpen(o => !o)} aria-label="Menu">
            <Icon name={open ? 'close' : 'menu'} size={22} color="#fff" />
          </button>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div className="mob-drawer">
            {LINKS.map(l => (
              <a key={l.href} href={l.href} className="mob-link" onClick={() => setOpen(false)}>{l.label}</a>
            ))}
            <div className="mob-ctas">
              <a href="tel:+998900000000" className="btn btn-ghost-w btn-sm"><Icon name="phone" size={14}/> +998 90 000-00-00</a>
              <a href="#contact" className="btn btn-accent btn-sm">Bepul maslahat</a>
            </div>
          </div>
        )}
      </nav>

      <style jsx>{`
        .nav-root {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          background: var(--me-ink);
          border-bottom: 1px solid rgba(255,255,255,.07);
          transition: all .25s;
        }
        .nav-root.nav-scrolled {
          background: rgba(22,24,29,.96);
          backdrop-filter: blur(14px);
        }
        .nav-inner {
          height: 68px; display: flex; align-items: center;
          justify-content: space-between; gap: 20px;
        }
        .nav-logo { display: flex; align-items: center; gap: 10px; }
        .nav-wordmark { display: flex; flex-direction: column; line-height: 1.1; }
        .nav-brand { font-family: var(--font-display); font-weight: 700; font-size: 13px; letter-spacing: .14em; color: #fff; }
        .nav-sub { font-family: var(--font-mono); font-size: 9px; letter-spacing: .14em; color: var(--gray-500); text-transform: uppercase; }
        .nav-links { display: flex; align-items: center; gap: 26px; }
        .nav-link { font-size: 14px; color: rgba(255,255,255,.6); transition: color .18s; }
        .nav-link:hover { color: #fff; }
        .nav-ctas { display: flex; gap: 10px; align-items: center; }
        .burger { display: none; background: none; border: none; cursor: pointer; padding: 4px; }
        .mob-drawer {
          background: var(--me-ink); border-top: 1px solid rgba(255,255,255,.08);
          padding: 12px 24px 24px;
        }
        .mob-link {
          display: block; padding: 13px 0; font-size: 16px;
          color: rgba(255,255,255,.75); border-bottom: 1px solid rgba(255,255,255,.06);
        }
        .mob-ctas { display: flex; gap: 10px; margin-top: 20px; flex-wrap: wrap; }
        .show-mob { display: none; }
        @media(max-width: 900px) {
          .hide-mob { display: none !important; }
          .show-mob { display: flex !important; }
          .burger { display: flex !important; }
        }
      `}</style>
    </>
  )
}
