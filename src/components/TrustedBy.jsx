import tataLogo from '../assets/clients/tata.webp';
import relianceLogo from '../assets/clients/reliance.png';
import adaniLogo from '../assets/clients/adani.png';
import ltLogo from '../assets/clients/lt.png';
import infosysLogo from '../assets/clients/infosys.webp';
import ScrollReveal from './ScrollReveal';

export default function TrustedBy() {
  return (
    <section className="trusted-bar" aria-label="Trusted by growing businesses">
      <div className="container trusted-bar__inner">
        <ScrollReveal variant="fade-left" delay={0} threshold={0.05}>
          <div className="trusted-bar__label">Trusted by Growing Businesses</div>
        </ScrollReveal>

        <div className="trusted-bar__logos">
          <ScrollReveal variant="zoom-in" delay={40} threshold={0.05}>
            <div className="trusted-logo" title="TATA">
              <img
                src={tataLogo}
                alt="TATA"
                className="trusted-logo__img trusted-logo__img--tata"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-in" delay={90} threshold={0.05}>
            <div className="trusted-logo trusted-logo--stacked" title="Reliance">
              <img
                src={relianceLogo}
                alt="Reliance"
                className="trusted-logo__img trusted-logo__img--reliance"
              />
              <span className="trusted-logo__wordmark">Reliance</span>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-in" delay={140} threshold={0.05}>
            <div className="trusted-logo" title="adani">
              <img
                src={adaniLogo}
                alt="adani"
                className="trusted-logo__img trusted-logo__img--adani"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-in" delay={190} threshold={0.05}>
            <div className="trusted-logo" title="L&T">
              <img
                src={ltLogo}
                alt="L&T"
                className="trusted-logo__img trusted-logo__img--lt"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal variant="zoom-in" delay={240} threshold={0.05}>
            <div className="trusted-logo" title="Infosys">
              <img
                src={infosysLogo}
                alt="Infosys"
                className="trusted-logo__img trusted-logo__img--infosys"
              />
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
