import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

export default function ServiceModal({ service, onClose, onEnquire }) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-card__close" onClick={onClose} aria-label="Close modal">
          <X size={18} />
        </button>

        <span className="modal-card__badge">EPIQ Service Overview</span>
        <h3 id="service-modal-title" className="modal-card__title">
          {service.title}
        </h3>
        <p className="modal-card__desc">{service.shortDesc}</p>

        <div className="modal-card__highlights">
          <h4>What&apos;s Included</h4>
          <ul>
            {service.highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={16} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="modal-card__actions">
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onEnquire(service.title)}
          >
            <span>Request Consultation</span>
            <ArrowRight size={15} />
          </button>
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
