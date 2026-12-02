import {
  ArrowRight,
  GraduationCap,
  Laptop,
  Plus,
  ShieldCheck,
  UserSearch,
  Users,
} from 'lucide-react';
import { SERVICES } from '../data/landingData';
import ScrollReveal from './ScrollReveal';

const ICON_MAP = {
  users: Users,
  'shield-check': ShieldCheck,
  'graduation-cap': GraduationCap,
  monitor: Laptop,
  'plus-circle': Plus,
  'user-search': UserSearch,
};

export default function ServicesSection({ onSelectService }) {
  return (
    <section id="services" className="services section-padding">
      {/* Decorative top-left flowing blue wave */}
      <svg
        className="services__wave services__wave--tl"
        viewBox="0 0 260 210"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="srvWaveTL" x1="0" y1="0" x2="220" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0a78df" />
            <stop offset="100%" stopColor="#26b8ff" />
          </linearGradient>
        </defs>
        <path
          d="M0 0H235C185 48 110 74 68 128C40 164 20 186 0 205V0Z"
          fill="#bce6ff"
          fillOpacity="0.55"
        />
        <path
          d="M0 0H188C138 38 92 66 56 108C30 138 14 162 0 185V0Z"
          fill="url(#srvWaveTL)"
        />
        <path
          d="M0 0H116C74 28 34 62 0 112V0Z"
          fill="#064fa8"
          fillOpacity="0.4"
        />
      </svg>

      {/* Decorative bottom-right flowing blue wave */}
      <svg
        className="services__wave services__wave--br"
        viewBox="0 0 320 200"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="srvWaveBR" x1="40" y1="180" x2="310" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#24b3ff" />
            <stop offset="100%" stopColor="#0553b4" />
          </linearGradient>
        </defs>
        <path
          d="M320 200H18C94 146 158 108 214 68C258 36 288 18 320 4V200Z"
          fill="#bce6ff"
          fillOpacity="0.52"
        />
        <path
          d="M320 200H94C146 146 196 102 246 66C276 44 298 28 320 16V200Z"
          fill="url(#srvWaveBR)"
        />
        <path
          d="M320 200H176C220 156 268 116 320 82V200Z"
          fill="#043f8e"
          fillOpacity="0.45"
        />
      </svg>

      {/* Subtle corner dot grids */}
      <div className="services__dots services__dots--tr" aria-hidden="true" />
      <div className="services__dots services__dots--bl" aria-hidden="true" />

      <div className="container services__container">
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="section-header services__header">
            <div className="services__eyebrow-wrap">
              <span className="services__eyebrow-line" />
              <span className="services__eyebrow-pill">OUR SERVICES</span>
              <span className="services__eyebrow-line" />
            </div>

            <h2 className="services__title">
              Services That{' '}
              <span className="services__title-accent">
                Grow{' '}
                <span className="services__title-underlined">
                  With You
                  <svg
                    className="services__title-curve"
                    viewBox="0 0 210 14"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5C64 2.8 142 2.2 207 8.5"
                      stroke="#0d74db"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h2>

            <p className="section-subtitle services__subtitle">
              End-to-end business solutions designed for companies in Rajkot and across Gujarat —
              <br className="services__br" /> from people to technology to protection.
            </p>
          </div>
        </ScrollReveal>

        <div className="services__grid">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconKey] || Users;
            const isPlus = service.iconKey === 'plus-circle';

            return (
              <ScrollReveal
                key={service.id}
                variant="fade-up"
                delay={(idx % 3) * 90 + Math.floor(idx / 3) * 60}
                className="reveal-stretch"
              >
                <article
                  className="service-card"
                  onClick={() => onSelectService(service)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectService(service);
                    }
                  }}
                >
                  <span className="service-card__corner" aria-hidden="true" />

                  <div className="service-card__icon" aria-hidden="true">
                    <Icon size={28} strokeWidth={isPlus ? 3.2 : 2.1} />
                  </div>

                  <div className="service-card__body">
                    <h3 className="service-card__title">{service.title}</h3>
                    <p className="service-card__desc">{service.shortDesc}</p>
                  </div>

                  <span
                    className="service-card__arrow"
                    aria-label={`Learn more about ${service.title}`}
                  >
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </span>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal variant="zoom-in" delay={180}>
          <div className="services__cta-wrap">
            <a href="#contact" className="services__explore-btn">
              <span>Explore All Services</span>
              <ArrowRight size={16} strokeWidth={2.4} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
