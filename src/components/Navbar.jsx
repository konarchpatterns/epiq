import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, Send, X } from 'lucide-react';
import EpiqLogo from './EpiqLogo';
import { CONTACT_INFO, SERVICES } from '../data/landingData';

const NAV_LINKS = [
  { id: 'home', label: 'Home', to: '/#home' },
  { id: 'services', label: 'Services', to: '/#services', hasDropdown: true },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'why-epiq', label: 'Why EPIQ', to: '/#why-epiq' },
  { id: 'clients', label: 'Clients', to: '/#testimonials' },
  { id: 'contact', label: 'Contact', to: '/#contact' },
];

export default function Navbar() {
  const location = useLocation();
  const isServicePage = location.pathname.startsWith('/services');
  const isAboutPage = location.pathname === '/about';
  const [activeId, setActiveId] = useState('home');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimerRef = useRef(null);

  const openServicesMenu = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    closeTimerRef.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  const currentActive = isServicePage ? 'services' : isAboutPage ? 'about' : activeId;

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
                onMouseEnter={openServicesMenu}
                onMouseLeave={scheduleCloseServicesMenu}
              >
                <button
                  type="button"
                  className={`navbar__link navbar__link--btn ${
                    currentActive === link.id ? 'navbar__link--active' : ''
                  }`}
                  onClick={() => {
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
                </button>

                {servicesOpen && (
                  <div className="navbar__dropdown" role="menu">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.id}
                        to={`/services/${service.slug}`}
                        role="menuitem"
                        className="navbar__dropdown-item"
                        onClick={() => {
                          setServicesOpen(false);
                          setActiveId('services');
                        }}
                      >
                        <span className="navbar__dropdown-title">{service.title}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.id}
                to={link.to}
                className={`navbar__link ${currentActive === link.id ? 'navbar__link--active' : ''}`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </Link>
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
              <Link
                key={link.id}
                to={link.to}
                className={`navbar__mobile-link ${
                  currentActive === link.id ? 'navbar__mobile-link--active' : ''
                }`}
                onClick={() => handleLinkClick(link.id)}
              >
                {link.label}
              </Link>
            ))}

            <div className="navbar__mobile-services">
              {SERVICES.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  className="navbar__mobile-sublink"
                  onClick={() => setMobileOpen(false)}
                >
                  {service.title}
                </Link>
              ))}
            </div>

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
