import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Compass,
  Handshake,
  MapPin,
  Phone,
  ShieldCheck,
  Target,
  Users,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import EnquirySection from '../components/EnquirySection';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import epiqBuildingImg from '../assets/epiq-building.jpg';
import whyCollabImg from '../assets/why-collaboration.jpg';
import { CONTACT_INFO, SERVICES } from '../data/landingData';

const ABOUT_METRICS = [
  { value: '10+', label: 'Years of Industry Experience' },
  { value: '500+', label: 'Businesses Supported' },
  { value: '2 Offices', label: 'Bicon Mall & Fortune Imperia, Rajkot' },
  { value: '99%', label: 'Client Retention & Satisfaction' },
];

const CORE_VALUES = [
  {
    title: 'Compliance First',
    desc: 'Every HR policy, statutory filing, and safety audit is built to protect your organization with zero shortcuts.',
    Icon: ShieldCheck,
  },
  {
    title: 'One-Roof Accountability',
    desc: 'Instead of juggling five separate vendors for HR, IT, safety, and hiring, you get one dedicated team.',
    Icon: Handshake,
  },
  {
    title: 'Local, Face-to-Face Support',
    desc: 'With two offices in Rajkot, our specialists are available in person whenever your plant or office needs us.',
    Icon: MapPin,
  },
  {
    title: 'Growth-Oriented Execution',
    desc: 'Practical, scalable systems tailored for startups, family-run SMEs, and large industrial units alike.',
    Icon: Award,
  },
];

const RAJKOT_OFFICES = [
  {
    name: 'Bicon Mall Office',
    city: 'Rajkot, Gujarat',
    focus: 'HR Advisory, Statutory Compliance & Recruitment Desk',
    desc: 'Serving corporate offices, SMEs, and service businesses with walk-in consultations and compliance reviews.',
  },
  {
    name: 'Fortune Imperia Office',
    city: 'Rajkot, Gujarat',
    focus: 'IT Solutions, Training & Industrial EHS Support',
    desc: 'Dedicated hub for managed IT infrastructure, corporate workshops, and manufacturing plant safety audits.',
  },
];

export default function AboutPage() {
  const [selectedService, setSelectedService] = useState('');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePartnerClick = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-shell">
      <Navbar />

      <main>
        {/* About Hero */}
        <section className="svc-hero">
          <div className="svc-hero__bg-waves" aria-hidden="true">
            <svg viewBox="0 0 1440 460" preserveAspectRatio="none">
              <defs>
                <linearGradient id="aboutHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#053a7d" />
                  <stop offset="55%" stopColor="#0865be" />
                  <stop offset="100%" stopColor="#1494eb" />
                </linearGradient>
              </defs>
              <rect width="1440" height="460" fill="url(#aboutHeroGrad)" />
              <path
                d="M0 320C320 260 660 360 1440 240V460H0V320Z"
                fill="rgba(255, 255, 255, 0.08)"
              />
            </svg>
          </div>

          <div className="container svc-hero__inner">
            <div className="svc-hero__content">
              <nav className="svc-breadcrumb" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <span>/</span>
                <span aria-current="page">About Us</span>
              </nav>

              <div className="svc-hero__badge">
                <Building2 size={15} strokeWidth={2.2} />
                <span>ABOUT EPIQ BUSINESS SOLUTIONS</span>
              </div>

              <h1 className="svc-hero__title">
                Your Trusted Partner for
                <br />
                Sustainable Business Growth
              </h1>
              <p className="svc-hero__subtitle">
                Guided by our motto — <strong>Work together... Grow together</strong> — EPIQ brings
                HR, statutory compliance, IT infrastructure, training, health &amp; safety,
                recruitment, and insurance together under one roof in Rajkot, Gujarat.
              </p>

              <div className="svc-hero__actions">
                <button
                  type="button"
                  className="btn btn--white"
                  onClick={handlePartnerClick}
                >
                  <span>Schedule a Consultation</span>
                  <ArrowRight size={16} strokeWidth={2.4} />
                </button>
                <a href={CONTACT_INFO.phoneHref} className="btn btn--glass">
                  <Phone size={15} strokeWidth={2.2} />
                  <span>{CONTACT_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="svc-hero__media">
              <div className="svc-hero__image-card">
                <img
                  src={epiqBuildingImg}
                  alt="EPIQ Business Solutions office headquarters in Rajkot"
                  className="svc-hero__image"
                />
              </div>
            </div>
          </div>

          <div className="svc-hero__bottom-wave" aria-hidden="true">
            <svg viewBox="0 0 1440 52" preserveAspectRatio="none">
              <path
                d="M0,26 C360,56 960,4 1440,34 L1440,52 L0,52 Z"
                fill="#ffffff"
              />
            </svg>
          </div>
        </section>

        {/* 4-Card Metrics Strip */}
        <section className="svc-metrics">
          <div className="container">
            <div className="about-metrics__grid">
              {ABOUT_METRICS.map((metric, idx) => (
                <ScrollReveal key={metric.label} variant="fade-up" delay={idx * 70}>
                  <div className="svc-metric-card">
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="about-story section-padding">
          <div className="container about-story__grid">
            <ScrollReveal variant="fade-left" delay={0}>
              <div className="about-story__media">
                <img
                  src={whyCollabImg}
                  alt="EPIQ specialists collaborating on strategy, compliance, and analytics"
                  className="about-story__img"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-right" delay={100}>
              <div className="about-story__copy">
                <div className="eyebrow eyebrow--left">
                  <span className="eyebrow__line" />
                  <span>WHO WE ARE</span>
                </div>
                <h2 className="section-title">
                  Built on People, Process &amp;{' '}
                  <span className="text-accent">Protection</span>
                </h2>
                <p className="svc-overview__para">
                  Growing businesses in Rajkot and across Gujarat often struggle with fragmented
                  support—one consultant for PF/ESIC, another for hiring, a separate IT vendor, and
                  no unified accountability for workplace safety or employee training.
                </p>
                <p className="svc-overview__para">
                  <strong>EPIQ Business Solutions</strong> was founded to solve that gap. We combine
                  deep domain specialists across HR, labour law compliance, corporate training,
                  enterprise IT, EHS safety, insurance, and recruitment into one cohesive partner
                  that grows alongside your business.
                </p>

                <div className="about-story__checklist">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.slug}`}
                      className="about-story__chip"
                    >
                      <CheckCircle2 size={15} />
                      <span>{svc.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="about-mv section-padding">
          <div className="container about-mv__grid">
            <ScrollReveal variant="fade-up" delay={0} className="reveal-stretch">
              <div className="about-mv__card">
                <div className="about-mv__icon" aria-hidden="true">
                  <Target size={26} strokeWidth={2.1} />
                </div>
                <h3>Our Mission</h3>
                <p>
                  To empower startups, SMEs, and industrial enterprises with dependable, compliant,
                  and practical HR, IT, safety, and talent solutions under one roof—freeing
                  business owners to focus on innovation and growth.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-up" delay={100} className="reveal-stretch">
              <div className="about-mv__card">
                <div className="about-mv__icon" aria-hidden="true">
                  <Compass size={26} strokeWidth={2.1} />
                </div>
                <h3>Our Vision</h3>
                <p>
                  To be Gujarat&apos;s most trusted single-window business partner—recognized for
                  integrity, timely statutory protection, modern workplace technology, and lasting
                  client partnerships.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Core Values */}
        <section className="about-values section-padding">
          <div className="container">
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-header">
                <div className="services__eyebrow-wrap">
                  <span className="services__eyebrow-line" />
                  <span className="services__eyebrow-pill">OUR VALUES</span>
                  <span className="services__eyebrow-line" />
                </div>
                <h2 className="section-title">
                  What Guides <span className="text-accent">Every Engagement</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="about-values__grid">
              {CORE_VALUES.map(({ title, desc, Icon }, idx) => (
                <ScrollReveal
                  key={title}
                  variant="fade-up"
                  delay={idx * 80}
                  className="reveal-stretch"
                >
                  <div className="about-value-card">
                    <div className="about-value-card__icon" aria-hidden="true">
                      <Icon size={24} strokeWidth={2.1} />
                    </div>
                    <h3>{title}</h3>
                    <p>{desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Rajkot Offices */}
        <section className="about-offices section-padding">
          <div className="container">
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-header">
                <div className="eyebrow">
                  <span className="eyebrow__line" />
                  <span>LOCAL PRESENCE</span>
                  <span className="eyebrow__line" />
                </div>
                <h2 className="section-title">
                  Two Offices in <span className="text-accent">Rajkot</span>
                </h2>
                <p className="section-subtitle">
                  Responsive, face-to-face support whenever your team or factory needs us.
                </p>
              </div>
            </ScrollReveal>

            <div className="about-offices__grid">
              {RAJKOT_OFFICES.map((office, idx) => (
                <ScrollReveal
                  key={office.name}
                  variant="fade-up"
                  delay={idx * 100}
                  className="reveal-stretch"
                >
                  <div className="about-office-card">
                    <div className="about-office-card__top">
                      <div className="about-office-card__icon" aria-hidden="true">
                        <Users size={22} strokeWidth={2.1} />
                      </div>
                      <div>
                        <h3>{office.name}</h3>
                        <span>{office.city}</span>
                      </div>
                    </div>
                    <p className="about-office-card__focus">{office.focus}</p>
                    <p className="about-office-card__desc">{office.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <EnquirySection
          selectedService={selectedService}
          onSelectService={setSelectedService}
        />
      </main>

      <Footer />
    </div>
  );
}
