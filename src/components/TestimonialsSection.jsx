import { useState, useEffect, useRef } from 'react';
import {
  BadgeCheck,
  Building2,
  ChevronLeft,
  ChevronRight,
  Handshake,
  Star,
  Users,
} from 'lucide-react';
import avatarKetan from '../assets/avatar-ketan.jpg';
import avatarRiya from '../assets/avatar-riya.jpg';
import avatarAmit from '../assets/avatar-amit.jpg';
import { TESTIMONIALS } from '../data/landingData';
import ScrollReveal from './ScrollReveal';

const AVATARS = {
  ketan: avatarKetan,
  riya: avatarRiya,
  amit: avatarAmit,
};

const TESTIMONIAL_STATS = [
  { id: 'clients', target: 100, suffix: '+', label: 'Happy Clients', Icon: Users },
  { id: 'experience', target: 10, suffix: '+', label: 'Years of Experience', Icon: BadgeCheck },
  { id: 'businesses', target: 500, suffix: '+', label: 'Businesses Supported', Icon: Building2 },
  { id: 'satisfaction', target: 99, suffix: '%', label: 'Client Satisfaction', Icon: Handshake },
];

function AnimatedStatValue({ target, suffix }) {
  const [count, setCount] = useState(target);
  const spanRef = useRef(null);

  useEffect(() => {
    const node = spanRef.current;
    if (!node) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frameId;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const duration = 900;
          const startTime = performance.now();

          const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.max(1, Math.round(eased * target)));
            if (progress < 1) {
              frameId = requestAnimationFrame(step);
            }
          };

          cancelAnimationFrame(frameId);
          frameId = requestAnimationFrame(step);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [target]);

  return (
    <strong ref={spanRef}>
      {count}
      {suffix}
    </strong>
  );
}

export default function TestimonialsSection() {
  const [page, setPage] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);

  useEffect(() => {
    const updateView = () => {
      if (window.innerWidth < 720) {
        setCardsPerView(1);
      } else if (window.innerWidth < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(3);
      }
    };
    updateView();
    window.addEventListener('resize', updateView);
    return () => window.removeEventListener('resize', updateView);
  }, []);

  const totalPages = Math.ceil(TESTIMONIALS.length / cardsPerView);
  const safePage = page >= totalPages ? 0 : page;
  const visibleItems = TESTIMONIALS.slice(
    safePage * cardsPerView,
    safePage * cardsPerView + cardsPerView
  );

  const handlePrev = () => {
    setPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNext = () => {
    setPage((prev) => (prev + 1) % totalPages);
  };

  return (
    <section id="testimonials" className="testimonials">
      {/* Top-left flowing blue wave */}
      <svg
        className="testimonials__wave-tl"
        viewBox="0 0 280 220"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="testiWaveTL" x1="0" y1="0" x2="210" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1ca8f8" />
            <stop offset="100%" stopColor="#0864cb" />
          </linearGradient>
        </defs>
        <path
          d="M0 0H240C185 48 112 86 64 146C34 182 14 204 0 220V0Z"
          fill="#bce6ff"
          fillOpacity="0.52"
        />
        <path
          d="M0 0H182C132 36 78 70 40 122C20 150 8 172 0 190V0Z"
          fill="url(#testiWaveTL)"
        />
      </svg>

      {/* Top-right dot grid */}
      <div className="testimonials__bg-dots" aria-hidden="true" />

      <div className="container testimonials__container">
        <ScrollReveal variant="fade-up" delay={0}>
          <div className="section-header testimonials__header">
            <div className="services__eyebrow-wrap">
              <span className="services__eyebrow-line" />
              <span className="services__eyebrow-pill">TESTIMONIALS</span>
              <span className="services__eyebrow-line" />
            </div>

            <h2 className="testimonials__title">
              What Our Clients{' '}
              <span className="testimonials__title-underlined">
                Say
                <svg
                  className="testimonials__title-curve"
                  viewBox="0 0 110 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 9.5C32 3 76 2.5 108 8.5"
                    stroke="#0d74db"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="section-subtitle testimonials__subtitle">
              Real feedback from businesses who trust EPIQ for their people, process, and protection
              needs.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="fade-up" delay={60}>
          <div className="testimonials__carousel">
            <button
              type="button"
              className="testimonials__nav-btn testimonials__nav-btn--prev"
              onClick={handlePrev}
              aria-label="Previous testimonials"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="testimonials__grid">
              {visibleItems.map((item) => (
                <article key={item.id} className="testimonial-card">
                  {/* Top-right layered blue corner wave */}
                  <svg
                    className="testimonial-card__corner"
                    viewBox="0 0 110 90"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M20 0H110V84C92 48 64 20 20 0Z"
                      fill="#9fd8ff"
                      fillOpacity="0.6"
                    />
                    <path
                      d="M52 0H110V62C96 34 78 14 52 0Z"
                      fill="#0e86eb"
                      fillOpacity="0.88"
                    />
                  </svg>

                  <div>
                    <div className="testimonial-card__quote-icon" aria-hidden="true">
                      <svg viewBox="0 0 36 28" width="30" height="24" fill="none">
                        <defs>
                          <linearGradient id={`quoteBlue-${item.id}`} x1="0" y1="0" x2="36" y2="28" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#1ca4f8" />
                            <stop offset="100%" stopColor="#075dc4" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M14.5 2.5C8.5 5.2 4.5 10.5 4.5 17.2C4.5 22.5 7.8 25.5 11.8 25.5C15.5 25.5 18 22.8 18 19.4C18 16.2 15.8 14 12.6 14C11.8 14 11 14.2 10.4 14.5C11 10.8 13.4 7.6 17 5.8L14.5 2.5ZM31.5 2.5C25.5 5.2 21.5 10.5 21.5 17.2C21.5 22.5 24.8 25.5 28.8 25.5C32.5 25.5 35 22.8 35 19.4C35 16.2 32.8 14 29.6 14C28.8 14 28 14.2 27.4 14.5C28 10.8 30.4 7.6 34 5.8L31.5 2.5Z"
                          fill={`url(#quoteBlue-${item.id})`}
                        />
                      </svg>
                    </div>

                    <p className="testimonial-card__text">{item.quote}</p>
                  </div>

                  <div className="testimonial-card__footer">
                    <div className="testimonial-card__author">
                      <img
                        src={AVATARS[item.avatarKey]}
                        alt={item.name}
                        className="testimonial-card__avatar"
                      />
                      <div>
                        <div className="testimonial-card__name">{item.name}</div>
                        <div className="testimonial-card__role">{item.role}</div>
                      </div>
                    </div>

                    <div
                      className="testimonial-card__stars"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, starIdx) => (
                        <Star key={starIdx} size={14} fill="#f5b301" stroke="#f5b301" />
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <button
              type="button"
              className="testimonials__nav-btn testimonials__nav-btn--next"
              onClick={handleNext}
              aria-label="Next testimonials"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </ScrollReveal>

        <div className="testimonials__dots" role="tablist" aria-label="Testimonial slides">
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={safePage === idx}
              aria-label={`Slide ${idx + 1}`}
              className={`testimonials__dot ${safePage === idx ? 'testimonials__dot--active' : ''}`}
              onClick={() => setPage(idx)}
            />
          ))}
        </div>

        {/* Bottom 4-Stat Trust Bar */}
        <div className="testimonials__stats">
          {TESTIMONIAL_STATS.map(({ id, target, suffix, label, Icon }, idx) => (
            <ScrollReveal key={id} variant="fade-up" delay={idx * 80}>
              <div className="testi-stat">
                <div className="testi-stat__icon" aria-hidden="true">
                  <Icon size={30} strokeWidth={1.9} />
                </div>
                <div className="testi-stat__text">
                  <AnimatedStatValue target={target} suffix={suffix} />
                  <span>{label}</span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Bottom flowing blue wave */}
      <div className="testimonials__bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <defs>
            <linearGradient id="testiWaveBR" x1="0" y1="60" x2="1440" y2="10" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8bd4ff" stopOpacity="0.45" />
              <stop offset="65%" stopColor="#1ca8f8" stopOpacity="0.82" />
              <stop offset="100%" stopColor="#0452b3" />
            </linearGradient>
          </defs>
          <path
            d="M0,44 C260,12 520,54 880,68 C1140,76 1300,34 1440,0 L1440,80 L0,80 Z"
            fill="#c6e9ff"
            fillOpacity="0.52"
          />
          <path
            d="M0,66 C340,74 780,76 1120,56 C1270,46 1365,26 1440,6 L1440,80 L0,80 Z"
            fill="url(#testiWaveBR)"
          />
        </svg>
      </div>
    </section>
  );
}
