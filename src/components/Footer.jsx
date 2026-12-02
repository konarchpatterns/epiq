import { Mail, MapPin, Phone } from 'lucide-react';
import EpiqLogo from './EpiqLogo';
import { CONTACT_INFO, SERVICES } from '../data/landingData';
import ScrollReveal from './ScrollReveal';

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#why-epiq' },
  { label: 'Why EPIQ', href: '#why-epiq' },
  { label: 'Clients', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onSelectService }) {
  return (
    <footer className="footer">
      <div className="container footer__top">
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="footer__brand">
            <EpiqLogo variant="light" />
            <p className="footer__about">
              Complete business solutions for HR, IT, insurance, recruitment, and workplace safety —
              serving Rajkot, Gujarat.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={80}>
          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="footer__link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={160}>
          <div className="footer__col">
            <h4 className="footer__heading">Our Services</h4>
            <ul className="footer__list">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="footer__link"
                    onClick={() => onSelectService?.(service)}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={240}>
          <div className="footer__col">
            <h4 className="footer__heading">Get in Touch</h4>
            <ul className="footer__contact-list">
              <li>
                <Phone size={15} className="footer__contact-icon" />
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phone}</a>
              </li>
              <li>
                <Mail size={15} className="footer__contact-icon" />
                <a href={CONTACT_INFO.emailHref}>{CONTACT_INFO.email}</a>
              </li>
              <li>
                <MapPin size={15} className="footer__contact-icon" />
                <span>{CONTACT_INFO.address}</span>
              </li>
            </ul>
          </div>
        </ScrollReveal>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p className="footer__copyright">
            &copy; 2026 EPIQ Business Solutions. All rights reserved.
          </p>

          <div className="footer__bottom-right">
            <span className="footer__tagline">{CONTACT_INFO.tagline}</span>
            <div className="footer__socials">
              <a
                href="#contact"
                aria-label="LinkedIn"
                className="footer__social-btn"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Facebook"
                className="footer__social-btn"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.63 13.76 6 15.09 6H16.78V3.14C16.49 3.1 15.49 3 14.33 3C11.9 3 10.24 4.48 10.24 7.2V9.6H7.5V12.8H10.24V21H13.5Z" />
                </svg>
              </a>
              <a
                href="#contact"
                aria-label="Instagram"
                className="footer__social-btn"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
