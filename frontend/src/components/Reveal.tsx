import { useRef, type ReactNode } from 'react';
import { useBrowserLayoutEffect } from '../hooks/useBrowserLayoutEffect';

/**
 * Plays its entrance once, when the guest scrolls to it. The styles are under [data-reveal] in index.css.
 * Content is only hidden while it is still below the screen, so it always shows without JavaScript.
 */
export default function Reveal({ children, className, photos = false }: { children: ReactNode; className?: string; photos?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useBrowserLayoutEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (element.getBoundingClientRect().top < window.innerHeight) return;
    element.dataset.reveal = 'wait';
    // The large top margin also reveals anything a tab jumped past.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.reveal = 'in';
      observer.disconnect();
    }, { rootMargin: '100000px 0px -12% 0px' });
    observer.observe(element);
    return () => { observer.disconnect(); delete element.dataset.reveal; };
  }, []);

  return <div ref={ref} className={`${photos ? 'reveal-photos' : 'reveal'} ${className ?? ''}`}>{children}</div>;
}
