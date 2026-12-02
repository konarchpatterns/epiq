import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, Phone, Send, X } from 'lucide-react';
import EpiqLogo from './EpiqLogo';
import { CONTACT_INFO, SERVICES } from '../data/landingData';

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'services', label: 'Services', href: '#services', hasDropdown: true },
  { id: 'about', label: 'About', href: '#why-epiq' },
  { id: 'why-epiq', label: 'Why EPIQ', href: '#why-epiq' },
  { id: 'clients', label: 'Clients', href: '#testimonials' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Navbar({ onSelectService }) {
  const [activeId, setActiveId] = useState('home');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleLinkClick = (id) => {
    setActiveId(id);
    setServicesOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <EpiqLogo variant="dark" />

        <nav className="navbar__nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) =>
            link.hasDropdown ? (
              <div
                key={link.id}
                className="navbar__dropdown-wrap"
                ref={dropdownRef}
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <a
                  href={link.href}
                  className={`navbar__link ${activeId === link.id ? 'navbar__link--active' : ''}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setServicesOpen((prev) => !prev);
                    setActiveId(link.id);
                  }}
                  aria-expanded={servicesOpen}
                >
                  <span>{link.label}</span>
                  <ChevronDown
                    size={14}
                    className={`navbar__chevron ${servicesOpen ? 'is-rotated' : ''}`}
                  />
                </a>

                {servicesOpen && (
                  <div className="navbar__dropdown" role="menu">
                    {SERVICES.map((service) => (
                      <a
                        key={service.id}
                        href="#services"
                        role="menuitem"
                        className="navbar__dropdown-item"
                        onClick={() => {
                          setServicesOpen(false);
                          setActiveId('services');
                          onSelectService?.(service);
                        }}
                      >
                        <span className="navbar__dropdown-title">{service.title}</span>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={link.id}
                href={link.href}
                className={`navbar__link ${activeId === link.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="navbar__actions">
          <a href={CONTACT_INFO.phoneHref} className="navbar__phone">
            <span className="navbar__phone-icon">
              <Phone size={15} strokeWidth={2.2} />
            </span>
            <span>{CONTACT_INFO.phone}</span>
          </a>

          <a href="#contact" className="btn btn--primary navbar__cta">
            <Send size={14} strokeWidth={2.2} />
            <span>Get in Touch</span>
          </a>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile">
          <div className="container navbar__mobile-inner">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`navbar__mobile-link ${
                  activeId === link.id ? 'navbar__mobile-link--active' : ''
                }`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </a>
            ))}
            <div className="navbar__mobile-footer">
              <a href={CONTACT_INFO.phoneHref} className="navbar__phone">
                <Phone size={15} />
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a
                href="#contact"
                className="btn btn--primary"
                onClick={() => setMobileOpen(false)}
              >
                <Send size={14} />
                <span>Get in Touch</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
