import { useEffect, useState } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { sections } from '../lib/sections';

/**
 * The tab to highlight: the section being read on the home page, or the subject of any other page.
 * After a tab is pressed it stays on that tab until the page stops moving, instead of flicking through the ones it passes.
 */
export function useActiveSection() {
  const { pathname, hash, key } = useLocation();
  const type = useNavigationType();
  const [reading, setReading] = useState('home');
  const [settled, setSettled] = useState('');

  useEffect(() => {
    if (pathname !== '/') return;
    let frame = 0;
    const settle = () => { update(); setSettled(key); };
    let timer = window.setTimeout(settle, 600);
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      const atEnd = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const reached = atEnd ? sections : sections.filter(({ id }) => {
        const element = document.getElementById(id);
        return element && element.getBoundingClientRect().top <= line;
      });
      setReading(reached[reached.length - 1]?.id ?? 'home');
    };
    const schedule = () => {
      frame ||= requestAnimationFrame(update);
      window.clearTimeout(timer);
      // Older Safari does not report the end of a scroll, so wait for a pause instead.
      if (!('onscrollend' in document)) timer = window.setTimeout(settle, 200);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('scrollend', settle);
    window.addEventListener('resize', schedule);
    window.addEventListener('wheel', settle, { passive: true });
    window.addEventListener('touchstart', settle, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('scrollend', settle);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('wheel', settle);
      window.removeEventListener('touchstart', settle);
    };
  }, [pathname, key]);

  if (pathname !== '/') return sections.find(({ page }) => page && (pathname === page || pathname.startsWith(page + '/')))?.id;
  if (type !== 'POP' && settled !== key) return sections.find(({ id }) => '#' + id === hash)?.id ?? 'home';
  return reading;
}
