import {
  ArrowRight,
  Handshake,
  Laptop,
  MapPin,
  PlusSquare,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import whyVisualImg from '../assets/why-collaboration.jpg';
import { WHY_PILLARS } from '../data/landingData';
import ScrollReveal from './ScrollReveal';

const PILLAR_ICONS = {
  handshake: Handshake,
  'map-pin': MapPin,
  shield: ShieldCheck,
  'trending-up': TrendingUp,
};

const FLOATING_BADGES = [
  { id: 'hr', label: 'HR Solutions', Icon: Users, posClass: 'why-float--hr' },
  { id: 'it', label: 'IT Solutions', Icon: Laptop, posClass: 'why-float--it' },
  { id: 'ins', label: 'Insurance', Icon: ShieldCheck, posClass: 'why-float--ins' },
  { id: 'safety', label: 'Health & Safety', Icon: PlusSquare, posClass: 'why-float--safety' },
];

export default function WhyChooseSection() {
  return (
    <section id="why-epiq" className="why-epiq">
      {/* Sleek layered left-edge accent ribbon */}
      <svg
        className="why-epiq__wave-left"
        viewBox="0 0 260 500"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="whyRibbonA" x1="0" y1="20" x2="210" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1ca8f8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8ed8ff" stopOpacity="0.12" />
          </linearGradient>
          <linearGradient id="whyRibbonB" x1="0" y1="0" x2="140" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0869d2" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#28b8ff" stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path
          d="M0 0C92 48 164 136 168 242C172 346 106 438 0 492V0Z"
          fill="url(#whyRibbonA)"
        />
        <path
          d="M0 32C64 84 102 158 98 242C94 324 54 398 0 448V32Z"
          fill="url(#whyRibbonB)"
        />
        <circle cx="152" cy="116" r="8" fill="#38bdf8" fillOpacity="0.45" />
        <circle cx="176" cy="340" r="5" fill="#0b74d8" fillOpacity="0.35" />
      </svg>

      {/* Top-right & bottom-left subtle dot patterns */}
      <div className="why-epiq__dots" aria-hidden="true" />
      <div className="why-epiq__dots why-epiq__dots--bl" aria-hidden="true" />

      <div className="container why-epiq__container">
        <div className="why-epiq__layout">
          {/* Left: Orbit-framed collaboration photo + 4 floating service badges */}
          <div className="why-epiq__visual">
            <ScrollReveal variant="zoom-in" delay={40} className="why-epiq__orbit-reveal">
              <div className="why-epiq__orbit-wrap">
                <svg className="why-epiq__orbit-svg" viewBox="0 0 480 480" fill="none" aria-hidden="true">
                  <circle
                    cx="240"
                    cy="240"
                    r="226"
                    stroke="rgba(12, 114, 218, 0.22)"
                    strokeWidth="1.6"
                    strokeDasharray="6 7"
                  />
                  <circle cx="72" cy="86" r="5" fill="#189ef4" />
                  <circle cx="408" cy="96" r="5" fill="#189ef4" />
                  <circle cx="64" cy="378" r="5" fill="#0b69cc" />
                  <circle cx="414" cy="382" r="5" fill="#0b69cc" />
                </svg>

                <div className="why-epiq__photo-ring">
                  <div className="why-epiq__photo-wrap">
                    <img
                      src={whyVisualImg}
                      alt="Business team collaborating on strategy, insurance, and analytics"
                      className="why-epiq__photo"
                    />
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {FLOATING_BADGES.map(({ id, label, Icon, posClass }, idx) => (
              <ScrollReveal
                key={id}
                variant="zoom-in"
                delay={140 + idx * 80}
                className={`why-float-anchor ${posClass}`}
              >
                <div className="why-float">
                  <div className="why-float__icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2.2} />
                  </div>
                  <span className="why-float__label">{label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Right: Heading + 2x2 Pillar Cards + Learn More CTA */}
          <div className="why-epiq__content">
            <ScrollReveal variant="fade-right" delay={0}>
              <div className="why-epiq__eyebrow">
                <span className="why-epiq__eyebrow-line" />
                <span>WHY CHOOSE EPIQ</span>
                <span className="why-epiq__eyebrow-line" />
              </div>

              <h2 className="why-epiq__title">
                Your Partner for
                <br />
                <span className="why-epiq__title-accent">Sustainable Growth</span>
              </h2>

              <p className="why-epiq__desc">
                We believe great businesses are built when people, process, and protection work
                together.
              </p>
            </ScrollReveal>

            <div className="why-epiq__cards">
              {WHY_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[pillar.iconKey] || Handshake;
                return (
                  <ScrollReveal
                    key={pillar.id}
                    variant="fade-up"
                    delay={80 + idx * 75}
                    className="reveal-stretch"
                  >
                    <div className="pillar-card">
                      <div className="pillar-card__icon" aria-hidden="true">
                        <Icon size={23} strokeWidth={2.1} />
                      </div>
                      <div className="pillar-card__content">
                        <h3 className="pillar-card__title">{pillar.title}</h3>
                        <p className="pillar-card__desc">{pillar.description}</p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>

            <ScrollReveal variant="fade-up" delay={260}>
              <div className="why-epiq__cta-wrap">
                <a href="#contact" className="why-epiq__cta">
                  <span>Learn More</span>
                  <ArrowRight size={16} strokeWidth={2.4} />
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Bottom flowing blue wave seamlessly bridging into Testimonials */}
      <div className="why-epiq__bottom-wave" aria-hidden="true">
        <svg viewBox="0 0 1440 84" preserveAspectRatio="none">
          <defs>
            <linearGradient id="whyBottomBlue" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1ca8f8" />
              <stop offset="55%" stopColor="#26b8ff" />
              <stop offset="100%" stopColor="#0455b8" />
            </linearGradient>
          </defs>
          <path
            d="M0,26 C180,68 410,64 690,46 C980,28 1220,16 1440,0 L1440,84 L0,84 Z"
            fill="#bce6ff"
            fillOpacity="0.45"
          />
          <path
            d="M0,40 C210,74 470,68 770,50 C1050,32 1260,26 1440,6 L1440,84 L0,84 Z"
            fill="url(#whyBottomBlue)"
          />
          {/* Smooth organic transition into Testimonials background on the right while keeping left blue wave connected */}
          <path
            d="M195,84 C430,66 860,68 1440,34 L1440,84 Z"
            fill="#f5faff"
          />
        </svg>
      </div>
    </section>
  );
}
