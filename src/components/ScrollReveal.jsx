import { useEffect, useRef, useState } from 'react';

let lastScrollY = typeof window !== 'undefined' ? window.scrollY : 0;
let scrollDirection = 'down';

if (typeof window !== 'undefined') {
  window.addEventListener(
    'scroll',
    () => {
      const currentY = window.scrollY;
      if (currentY > lastScrollY + 1) {
        scrollDirection = 'down';
      } else if (currentY < lastScrollY - 1) {
        scrollDirection = 'up';
      }
      lastScrollY = currentY;
    },
    { passive: true }
  );
}

/**
 * Bidirectional scroll-reveal wrapper using IntersectionObserver on an
 * untransformed outer element to avoid edge-oscillation while replaying
 * animations smoothly when scrolling both down and up.
 */
export default function ScrollReveal({
  children,
  variant = 'fade-up',
  delay = 0,
  threshold = 0.08,
  className = '',
  style,
}) {
  const wrapRef = useRef(null);
  const [visible, setVisible] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [enterDir, setEnterDir] = useState('down');

  useEffect(() => {
    const node = wrapRef.current;
    if (!node) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Determine entry direction using both scroll direction and viewport position
          const rect = entry.boundingClientRect;
          const fromTop = rect.top < window.innerHeight * 0.35 && scrollDirection === 'up';
          setEnterDir(fromTop ? 'up' : 'down');
          setVisible(true);
        } else {
          setVisible(false);
        }
      },
      {
        threshold,
        rootMargin: '0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={wrapRef}
      className={`reveal-wrap ${visible ? 'is-visible' : ''} ${className}`}
      data-variant={variant}
      data-dir={enterDir}
      style={style}
    >
      <div
        className="reveal-inner"
        style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
      >
        {children}
      </div>
    </div>
  );
}
