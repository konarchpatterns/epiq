import { ArrowRight, Handshake, Monitor, Phone, ShieldCheck, Users } from 'lucide-react';
import heroTeamImg from '../assets/hero-team.jpg';
import ScrollReveal from './ScrollReveal';

const HERO_FEATURES = [
  {
    icon: Users,
    title: 'HR',
    subtitle: 'Setup & Compliance',
  },
  {
    icon: Monitor,
    title: 'IT',
    subtitle: 'Total Solutions',
  },
  {
    icon: ShieldCheck,
    title: 'Insurance',
    subtitle: 'All Types',
  },
];

export default function HeroSection() {
  return (
    <section id="home" className="hero">
      {/* Right-side full-bleed team photograph */}
      <div className="hero__photo-backdrop">
        <img
          src={heroTeamImg}
          alt="EPIQ Business Solutions corporate team"
          className="hero__photo-img"
        />
        {/* Playful 3-ray sparkle accent near the team's left shoulder/head */}
        <svg
          className="hero__sparkle"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
        >
          <path d="M18 4L19 14" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M7 9L14 16" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M4 20L13 21" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      </div>

      {/* Sweeping blue gradient wave overlay separating left copy and right team */}
      <div className="hero__curve-overlay" aria-hidden="true">
        <svg viewBox="0 0 1440 560" preserveAspectRatio="none" className="hero__curve-svg">
          <defs>
            <linearGradient id="heroBlueMain" x1="0%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#0581d6" />
              <stop offset="48%" stopColor="#075cb6" />
              <stop offset="100%" stopColor="#053a7a" />
            </linearGradient>
            <linearGradient id="heroRibbonLight" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26b4ff" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0c6dd1" stopOpacity="0.18" />
            </linearGradient>
            <linearGradient id="heroBottomRightRibbon" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0d74d8" />
              <stop offset="100%" stopColor="#22b2ff" />
            </linearGradient>
          </defs>

          {/* Soft outer translucent cyan curve behind main blue edge */}
          <path
            d="M0,0 L860,0 C745,145 695,315 712,560 L0,560 Z"
            fill="url(#heroRibbonLight)"
          />

          {/* Main solid gradient blue left wave */}
          <path
            d="M0,0 L810,0 C698,135 642,300 662,560 L0,560 Z"
            fill="url(#heroBlueMain)"
          />

          {/* Subtle curved inner highlight on the left */}
          <path
            d="M0,36 C195,90 380,45 550,0 L0,0 Z"
            fill="rgba(56, 198, 255, 0.14)"
          />

          {/* Bottom-left translucent wave */}
          <path
            d="M0,455 C160,480 295,515 470,545 L0,560 Z"
            fill="rgba(120, 214, 255, 0.34)"
          />

          {/* Bottom-right bright blue ribbon behind floating card */}
          <path
            d="M1110,560 C1235,518 1345,462 1440,392 L1440,560 Z"
            fill="url(#heroBottomRightRibbon)"
          />
        </svg>
      </div>

      {/* Top white wave dipping smoothly from the Navbar */}
      <div className="hero__top-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 44" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,26 C1260,6 1050,2 860,18 C640,36 330,44 0,14 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="container hero__inner">
        <div className="hero__content">
          <ScrollReveal variant="fade-up" delay={0}>
            <div className="hero__badge">
              <Handshake size={16} strokeWidth={2.2} />
              <span>Your Trusted Business Partner in Rajkot</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={80}>
            <h1 className="hero__title">
              Complete Business
              <br />
              Solutions
              <br />
              Under{' '}
              <span className="hero__one-roof">
                One Roof
                <svg
                  className="hero__underline"
                  viewBox="0 0 210 14"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 10.5C58 3.2 142 1.8 207 7.5"
                    stroke="#1de0ff"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={150}>
            <p className="hero__subtitle">
              HR, IT, insurance, health &amp; safety, recruitment, and compliance solutions — delivered
              with care for your business growth.
            </p>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={220}>
            <div className="hero__cta-row">
              <a href="#services" className="btn btn--white">
                <span>Explore Our Services</span>
                <ArrowRight size={16} strokeWidth={2.4} />
              </a>
              <a href="#contact" className="btn btn--glass">
                <Phone size={15} strokeWidth={2.2} />
                <span>Contact Us</span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="fade-up" delay={290}>
            <div className="hero__pillars">
              {HERO_FEATURES.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="hero__pillar">
                    <div className="hero__pillar-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={2} />
                    </div>
                    <div className="hero__pillar-text">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <div className="hero__right-col">
          {/* Mobile/tablet fallback inline photo shown when screen narrows */}
          <ScrollReveal variant="zoom-in" delay={140} className="hero__mobile-reveal">
            <div className="hero__mobile-photo">
              <img
                src={heroTeamImg}
                alt="EPIQ Business Solutions corporate team"
                className="hero__mobile-photo-img"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-in" delay={260} className="hero__float-reveal">
            <div className="hero__floating-card">
            <div className="hero__floating-icon" aria-hidden="true">
              <svg viewBox="0 0 36 36" width="32" height="32" fill="none">
                <defs>
                  <linearGradient id="growthBars" x1="4" y1="30" x2="32" y2="6" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#0857b2" />
                    <stop offset="100%" stopColor="#26b8ff" />
                  </linearGradient>
                </defs>
                <rect x="6" y="21" width="5.5" height="9" rx="1.5" fill="url(#growthBars)" />
                <rect x="14.5" y="16" width="5.5" height="14" rx="1.5" fill="url(#growthBars)" />
                <rect x="23" y="11" width="5.5" height="19" rx="1.5" fill="url(#growthBars)" />
                <path
                  d="M6.5 16.5L17 9.5L27 4.5"
                  stroke="#0e7ae6"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M21.8 4.2H27.6V9.8"
                  stroke="#0e7ae6"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="hero__floating-title">
                Growth
                <br />
                Focused
              </div>
              <div className="hero__floating-sub">Business Solutions</div>
            </div>
          </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Smooth bottom curved wave into Trusted By */}
      <div className="hero__bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 52" preserveAspectRatio="none">
          <path
            d="M0,42 C240,4 580,10 920,26 C1160,36 1330,30 1440,16 L1440,52 L0,52 Z"
            fill="rgba(166, 224, 255, 0.38)"
          />
          <path
            d="M0,46 C250,10 600,14 940,30 C1180,40 1340,34 1440,22 L1440,52 L0,52 Z"
            fill="#f7fbff"
          />
        </svg>
      </div>
    </section>
  );
}
