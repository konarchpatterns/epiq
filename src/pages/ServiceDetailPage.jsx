import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Laptop,
  Phone,
  Plus,
  ShieldCheck,
  UserSearch,
  Users,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import EnquirySection from '../components/EnquirySection';
import Footer from '../components/Footer';
import ScrollReveal from '../components/ScrollReveal';
import { CONTACT_INFO, SERVICES } from '../data/landingData';

const ICON_MAP = {
  users: Users,
  'shield-check': ShieldCheck,
  'graduation-cap': GraduationCap,
  monitor: Laptop,
  'plus-circle': Plus,
  'user-search': UserSearch,
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = SERVICES.find((item) => item.slug === slug) || SERVICES[0];
  const [selectedService, setSelectedService] = useState(service.title);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  const Icon = ICON_MAP[service.iconKey] || Users;
  const otherServices = SERVICES.filter((item) => item.slug !== service.slug);

  const handleRequestConsult = () => {
    setSelectedService(service.title);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-shell">
      <Navbar />

      <main>
        {/* Service Hero Banner */}
        <section className="svc-hero">
          <div className="svc-hero__bg-waves" aria-hidden="true">
            <svg viewBox="0 0 1440 460" preserveAspectRatio="none">
              <defs>
                <linearGradient id="svcHeroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#053a7d" />
                  <stop offset="55%" stopColor="#0865be" />
                  <stop offset="100%" stopColor="#1494eb" />
                </linearGradient>
              </defs>
              <rect width="1440" height="460" fill="url(#svcHeroGrad)" />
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
                <Link to="/#services">Services</Link>
                <span>/</span>
                <span aria-current="page">{service.title}</span>
              </nav>

              <div className="svc-hero__badge">
                <Icon size={15} strokeWidth={2.2} />
                <span>{service.eyebrow}</span>
              </div>

              <h1 className="svc-hero__title">{service.title}</h1>
              <p className="svc-hero__subtitle">{service.heroSubtitle}</p>

              <div className="svc-hero__actions">
                <button
                  type="button"
                  className="btn btn--white"
                  onClick={handleRequestConsult}
                >
                  <span>Request Consultation</span>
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
                  src={service.image}
                  alt={service.imageAlt}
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

        {/* Key Metrics Strip */}
        <section className="svc-metrics">
          <div className="container">
            <div className="svc-metrics__grid">
              {service.metrics.map((metric, idx) => (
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

        {/* Overview & Ideal For */}
        <section className="svc-overview section-padding">
          <div className="container svc-overview__grid">
            <ScrollReveal variant="fade-left" delay={0}>
              <div className="svc-overview__copy">
                <div className="eyebrow eyebrow--left">
                  <span className="eyebrow__line" />
                  <span>SERVICE OVERVIEW</span>
                </div>
                <h2 className="section-title">
                  Why <span className="text-accent">{service.title}</span> Matters
                </h2>
                {service.overview.map((para) => (
                  <p key={para.slice(0, 24)} className="svc-overview__para">
                    {para}
                  </p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal variant="fade-right" delay={100}>
              <div className="svc-ideal-card">
                <h3>Who This Is Ideal For</h3>
                <ul className="svc-ideal-list">
                  {service.idealFor.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={18} strokeWidth={2.2} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="svc-ideal-highlights">
                  <h4>Core Focus Areas</h4>
                  <ul>
                    {service.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* Deliverables Grid */}
        <section className="svc-deliverables section-padding">
          <div className="container">
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-header">
                <div className="services__eyebrow-wrap">
                  <span className="services__eyebrow-line" />
                  <span className="services__eyebrow-pill">WHAT WE DELIVER</span>
                  <span className="services__eyebrow-line" />
                </div>
                <h2 className="section-title">
                  Comprehensive Scope for <span className="text-accent">Your Business</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="svc-deliverables__grid">
              {service.deliverables.map((item, idx) => (
                <ScrollReveal
                  key={item.title}
                  variant="fade-up"
                  delay={(idx % 3) * 80}
                  className="reveal-stretch"
                >
                  <article className="svc-deliv-card">
                    <div className="svc-deliv-card__num">0{idx + 1}</div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4-Step Process */}
        <section className="svc-process section-padding">
          <div className="container">
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-header">
                <div className="eyebrow">
                  <span className="eyebrow__line" />
                  <span>OUR APPROACH</span>
                  <span className="eyebrow__line" />
                </div>
                <h2 className="section-title">
                  How EPIQ <span className="text-accent">Executes</span>
                </h2>
              </div>
            </ScrollReveal>

            <div className="svc-process__grid">
              {service.process.map((step, idx) => (
                <ScrollReveal
                  key={step.step}
                  variant="fade-up"
                  delay={idx * 90}
                  className="reveal-stretch"
                >
                  <div className="svc-step-card">
                    <span className="svc-step-card__badge">Step {step.step}</span>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="svc-faq section-padding">
          <div className="container svc-faq__container">
            <ScrollReveal variant="fade-up" delay={0}>
              <div className="section-header">
                <div className="eyebrow">
                  <span className="eyebrow__line" />
                  <span>FREQUENT QUESTIONS</span>
                  <span className="eyebrow__line" />
                </div>
                <h2 className="section-title">Common Questions</h2>
              </div>
            </ScrollReveal>

            <div className="svc-faq__list">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className={`svc-faq-item ${isOpen ? 'is-open' : ''}`}
                  >
                    <button
                      type="button"
                      className="svc-faq-item__trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown size={18} className="svc-faq-item__icon" />
                    </button>
                    {isOpen && <p className="svc-faq-item__answer">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Explore Other Services */}
        <section className="svc-other section-padding">
          <div className="container">
            <div className="svc-other__header">
              <div>
                <h2 className="section-title">
                  Explore Other <span className="text-accent">Services</span>
                </h2>
                <p className="section-subtitle">
                  Discover how EPIQ supports every pillar of your organization under one roof.
                </p>
              </div>
              <Link to="/" className="btn btn--navy">
                <ArrowLeft size={15} />
                <span>Back to Home</span>
              </Link>
            </div>

            <div className="svc-other__grid">
              {otherServices.map((other) => {
                const OtherIcon = ICON_MAP[other.iconKey] || Users;
                return (
                  <Link
                    key={other.id}
                    to={`/services/${other.slug}`}
                    className="svc-other-card"
                  >
                    <div className="svc-other-card__icon" aria-hidden="true">
                      <OtherIcon size={20} strokeWidth={2.1} />
                    </div>
                    <div className="svc-other-card__body">
                      <h3>{other.title}</h3>
                      <span>View Service Details</span>
                    </div>
                    <ArrowRight size={15} className="svc-other-card__arrow" />
                  </Link>
                );
              })}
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
