import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { imageUrl } from '../lib/images';
import PhotoViewer from './PhotoViewer';

/** Swipe on phones, arrows and thumbnails on larger screens, tap to open full size. Photos are never cropped. */
export default function RoomGallery({ name, images }: { name: string; images: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const many = images.length > 1;

  if (!images.length) return <div className="tall grid place-items-center rounded-md bg-sand px-4 text-center text-stone-650">Room photos are on their way</div>;

  function show(next: number) {
    const target = (next + images.length) % images.length;
    setIndex(target);
    const element = track.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element?.scrollTo({ left: target * element.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  }
  const step = (event: React.KeyboardEvent) => {
    if (!many || viewing) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  };
  const arrow = 'absolute top-1/2 hidden h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/90 transition-colors hover:bg-white sm:grid';

  return (
    <div onKeyDown={step} className="[--around:9rem] lg:sticky lg:top-24 lg:flex lg:flex-row-reverse lg:justify-end lg:gap-3 lg:[--around:12rem]">
      <div className="tall relative mx-auto min-w-0 lg:mx-0">
        <div ref={track} role="region" aria-label={`Photos of ${name}`} tabIndex={0}
          className="swipe swipe-now hide-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto rounded-md bg-sand"
          onScroll={(event) => { const { scrollLeft, clientWidth } = event.currentTarget; if (clientWidth) setIndex(Math.round(scrollLeft / clientWidth)); }}>
          {images.map((image, position) => (
            <button key={image} type="button" className="h-full w-full shrink-0 snap-center cursor-zoom-in" aria-label={`Open photo ${position + 1} of ${images.length}`}
              tabIndex={position === index ? 0 : -1} onClick={() => setViewing(true)}>
              <img src={imageUrl(image, 960)} srcSet={[480, 800, 1200].map((width) => `${imageUrl(image, width)} ${width}w`).join(', ')} sizes="(min-width: 1024px) 500px, 100vw"
                alt={`${name}, photo ${position + 1}`} loading={position ? 'lazy' : 'eager'} decoding="async" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
        {many && <>
          <button type="button" aria-label="Previous photo" className={`${arrow} left-3`} onClick={() => show(index - 1)}><ChevronLeft size={22} aria-hidden="true" /></button>
          <button type="button" aria-label="Next photo" className={`${arrow} right-3`} onClick={() => show(index + 1)}><ChevronRight size={22} aria-hidden="true" /></button>
        </>}
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-2 rounded bg-navy/80 px-3 py-1.5 text-base text-white"><Expand size={16} aria-hidden="true" />{index + 1} / {images.length}</span>
      </div>
      {many && (
        <div className="hide-scrollbar mt-3 flex gap-3 overflow-x-auto p-1 lg:mt-0 lg:max-h-[max(19.5rem,calc(100svh-12rem))] lg:shrink-0 lg:flex-col lg:overflow-y-auto">
          {images.map((image, position) => (
            <button key={image} type="button" aria-label={`Show photo ${position + 1}`} aria-current={position === index} onClick={() => show(position)}
              className={`h-[4.5rem] w-12 shrink-0 overflow-hidden rounded transition-opacity ${position === index ? 'ring-2 ring-gold-deep ring-offset-2' : 'opacity-65 hover:opacity-100'}`}>
              <img src={imageUrl(image, 160)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
      {viewing && <PhotoViewer label={`${name}, full size photos`} start={index} onClose={() => setViewing(false)}
        photos={images.map((image, position) => ({ src: imageUrl(image, 1200), alt: `${name}, photo ${position + 1}` }))} />}
    </div>
  );
}
