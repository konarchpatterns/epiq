import { Link } from 'react-router-dom';
import epiqLogoImg from '../assets/epiq-logo.png';

export default function EpiqLogo({ variant = 'dark' }) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/#home"
      className={`epiq-logo ${isLight ? 'epiq-logo--footer-badge' : 'epiq-logo--navbar'}`}
      aria-label="EPIQ Business Solutions Home"
    >
      <img
        src={epiqLogoImg}
        alt="EPIQ Business Solutions — Work together... Grow together"
        className="epiq-logo__img"
      />
    </Link>
  );
}
