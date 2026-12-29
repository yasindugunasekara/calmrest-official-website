import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { trackEvent } from '../utils/analytics';
import Photo from './Photo';
import PhotoViewer from './PhotoViewer';
import Reveal from './Reveal';

const photos = [
  ['balcony', 'Balcony with a rocking chair and hanging plants'], ['bed-canopy', 'Wooden canopy bed with a mosquito net'],
  ['loungers', 'Green sun loungers on the covered terrace'], ['house-night', 'Calm Rest lit up at night'],
  ['veranda', 'Veranda opening onto garden chairs'], ['table', 'Table with a vase of white flowers'],
  ['lane', 'The lane to Calm Rest with palms and flowers'], ['sunset', 'Beach at sunset near Calm Rest'],
];
const full = photos.map(([name, alt]) => ({ src: `/photos/${name}-${name === 'lane' ? 800 : 1200}.webp`, alt }));

/** Photos of the house: a row to swipe through on the home page, or a grid. Pressing one opens it full size. */
export default function HousePhotos({ grid = false }: { grid?: boolean }) {
  const track = useRef<HTMLUListElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  function move(direction: number) {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    track.current?.scrollBy({ left: direction * track.current.clientWidth * 0.8, behavior: calm ? 'instant' : 'smooth' });
  }
  const arrow = 'grid h-12 w-12 place-items-center rounded-full border border-navy/40 transition-colors hover:border-navy hover:bg-navy hover:text-white';

  return (
    <>
      <Reveal photos>
        <ul ref={track} onScroll={(event) => {
          const { scrollLeft, clientWidth, scrollWidth } = event.currentTarget;
          if (progress.current) progress.current.style.transform = `scaleX(${(scrollLeft + clientWidth) / scrollWidth})`;
        }} className={grid ? 'grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4' : 'photo-row swipe hide-scrollbar flex snap-x gap-3 overflow-x-auto py-1 sm:gap-5'}>
          {photos.map(([name, alt], index) => (
            <li key={name} className={grid ? '' : 'w-[min(72vw,19rem,calc((100svh-13rem)*2/3))] min-w-[11rem] shrink-0 snap-start'} style={{ '--i': Math.min(index, 4) } as React.CSSProperties}>
              <a href={full[index].src} draggable={false} aria-label={'Open photo: ' + alt} className="photo block aspect-[2/3] w-full cursor-zoom-in"
                onClick={(event) => { event.preventDefault(); setOpen(index); trackEvent('view_photos', { photo_name: name }); }}>
                <Photo name={name} alt={alt} sizes={grid ? '(min-width: 1024px) 285px, 50vw' : '(min-width: 640px) 304px, 72vw'} />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      {!grid && <div aria-hidden="true" className="mx-5 mt-5 h-0.5 bg-sand sm:hidden"><div ref={progress} className="h-full origin-left scale-x-[.17] bg-gold" /></div>}
      {!grid && (
        <div className="wrap mt-6 hidden gap-3 sm:flex">
          <button type="button" aria-label="Earlier photos" className={arrow} onClick={() => move(-1)}><ChevronLeft size={24} aria-hidden="true" /></button>
          <button type="button" aria-label="More photos" className={arrow} onClick={() => move(1)}><ChevronRight size={24} aria-hidden="true" /></button>
        </div>
      )}
      {open !== null && <PhotoViewer label="Photos of Calm Rest" photos={full} start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
