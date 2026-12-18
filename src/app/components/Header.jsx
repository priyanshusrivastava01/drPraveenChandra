import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LOCATIONS, PATIENT_FORM_URL, SERVICES } from '../data/adaData';
import './Header.css';

export default function Header({ onOpenBookModal }) {
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [phoneOpen, setPhoneOpen] = useState(false);
  const [selectedLoc, setSelectedLoc] = useState(LOCATIONS[0]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
    setPhoneOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`ada-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="ada-header-inner">
          {/* Brand and primary navigation */}
          <div className="ada-header-left">
            <Link to="/" className="ada-logo-link" aria-label="Dr. Praveen Chandra — Home">
              <img
                src="/images/doctor/dr-praveen-logo.webp"
                alt="Dr. Praveen Chandra — Padma Shri"
                className="ada-logo-img"
              />
            </Link>

            <nav className="ada-header-triggers" aria-label="Primary">
              <button
                type="button"
                className="ada-nav-trigger"
                onClick={() => setMenuOpen((o) => !o)}
                aria-expanded={menuOpen}
              >
                <span>Menu</span>
                <span className="ada-menu-bars" aria-hidden="true">
                  <span /><span />
                </span>
              </button>

              <div
                className="ada-dropdown-wrap"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  className="ada-nav-trigger"
                  onClick={() => setServicesOpen((o) => !o)}
                  aria-expanded={servicesOpen}
                >
              <span>Procedures</span>
                  <span className="ada-chevron" aria-hidden="true">∨</span>
                </button>
                {servicesOpen && (
                  <div className="ada-dropdown-panel">
                    {SERVICES.map((srv) => (
                      <Link key={srv.slug} to={`/service/${srv.slug}`} className="ada-dropdown-link">
                        {srv.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>
          </div>

          {/* Appointment and phone actions */}
          <div className="ada-header-right">
            <a
              href={PATIENT_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ada-header-link ada-desktop-only"
            >
              Patient form ↗
            </a>

            <div className="ada-dropdown-wrap ada-desktop-only">
              <button
                type="button"
                className="ada-phone-trigger"
                onClick={() => setPhoneOpen((o) => !o)}
                aria-expanded={phoneOpen}
              >
                <span className="ada-phone-num">{selectedLoc.phone} ∨</span>
                <span className="ada-phone-loc">{selectedLoc.name}</span>
              </button>
              {phoneOpen && (
                <div className="ada-dropdown-panel ada-dropdown-panel--right">
                  {LOCATIONS.map((loc) => (
                    <a
                      key={loc.id}
                      href={`tel:${loc.phone.replace(/[^0-9+]/g, '')}`}
                      className="ada-dropdown-link"
                      onClick={() => {
                        setSelectedLoc(loc);
                        setPhoneOpen(false);
                      }}
                    >
                      <span>{loc.name}</span>
                      <span className="ada-loc-sub">{loc.phone}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              className="ada-book-pill ada-desktop-only"
              onClick={onOpenBookModal}
            >
              <span>Book Appointment</span>
              <span className="ada-book-plus" aria-hidden="true">+</span>
            </button>

            {/* Mobile right actions */}
            <a href={`tel:${selectedLoc.phone.replace(/[^0-9+]/g, '')}`} className="ada-mobile-circle ada-mobile-only" aria-label={`Call ${selectedLoc.name}`}>
              ☎
            </a>
            <button
              type="button"
              className="ada-mobile-circle ada-mobile-circle--dark ada-mobile-only"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle Menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? '✕' : '≡'}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Menu Overlay */}
      {menuOpen && (
        <div
          className="ada-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
        >
          <div className="ada-menu-overlay-inner">
            <div className="ada-menu-top">
              <span className="ada-menu-kicker">Navigation</span>
              <button type="button" className="ada-menu-close" onClick={() => setMenuOpen(false)}>
                Close ✕
              </button>
            </div>

            <div className="ada-menu-grid">
              <div className="ada-menu-col">
                <span className="ada-menu-col-label">Dr. Chandra</span>
                <Link to="/" className="ada-menu-big-link">Home</Link>
                <Link to="/about" className="ada-menu-big-link">About us</Link>
                <Link to="/technology" className="ada-menu-big-link">Technology</Link>
                <Link to="/blogs" className="ada-menu-big-link">Blogs</Link>
                <Link to="/contact" className="ada-menu-big-link">Contact</Link>
                <Link to="/treatments" className="ada-menu-big-link">Procedures</Link>
              </div>

              <div className="ada-menu-col">
                <span className="ada-menu-col-label">Cardiac Care</span>
                {SERVICES.map((srv) => (
                  <Link key={srv.slug} to={`/service/${srv.slug}`} className="ada-menu-sub-link">
                    {srv.title}
                  </Link>
                ))}
                <button
                  type="button"
                  className="ada-pill-btn ada-pill-btn--light"
                  style={{ marginTop: '1.5rem', alignSelf: 'flex-start' }}
                  onClick={() => {
                    setMenuOpen(false);
                    onOpenBookModal();
                  }}
                >
                  <span>Book Appointment</span>
                  <span className="ada-pill-icon">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
