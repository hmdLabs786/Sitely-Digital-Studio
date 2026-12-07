import { useEffect } from 'react';

const REVEAL_SELECTOR =
  '.reveal-up, .reveal-left, .reveal-right, .reveal-scale, .reveal-slide-left, .reveal-slide-right, .reveal-clip-image';

export default function useScrollReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (!elements.length) return;

    const revealAll = () => {
      elements.forEach((el) => el.classList.add('is-visible'));
    };

    if (!('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));

    // Guaranteed 600ms safety fallback so elements never stay stuck
    const fallbackTimer = setTimeout(revealAll, 600);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, []);
}
