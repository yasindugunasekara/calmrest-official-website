import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { imageUrl } from '../lib/images';

/** Swipe on phones, arrows and thumbnails on larger screens, tap to open full size. */
export default function RoomGallery({ name, images }: { name: string; images: string[] }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const many = images.length > 1;

  if (!images.length) return <div className="grid aspect-[4/5] place-items-center rounded-md bg-sand text-stone-650">Room photos are on their way</div>;

  function show(next: number) {
    const target = (next + images.length) % images.length;
    setIndex(target);
    const element = track.current;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element?.scrollTo({ left: target * element.clientWidth, behavior: calm ? 'auto' : 'smooth' });
  }
  const step = (event: React.KeyboardEvent) => {
    if (!many) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
  };
  const arrow = 'absolute top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full transition-colors';

  return (
    <div onKeyDown={step}>
      <div className="relative">
        <div ref={track} role="region" aria-label={`Photos of ${name}`} tabIndex={0}
          className="hide-scrollbar flex aspect-[4/5] snap-x snap-mandatory overflow-x-auto rounded-md bg-sand lg:aspect-[5/6]"
          onScroll={(event) => { const { scrollLeft, clientWidth } = event.currentTarget; if (clientWidth) setIndex(Math.round(scrollLeft / clientWidth)); }}>
          {images.map((image, position) => (
            <button key={image} type="button" className="h-full w-full shrink-0 snap-center cursor-zoom-in" aria-label={`Open photo ${position + 1} of ${images.length}`}
              tabIndex={position === index ? 0 : -1} onClick={() => dialog.current?.showModal()}>
              <img src={imageUrl(image, 960)} srcSet={[480, 800, 1200].map((width) => `${imageUrl(image, width)} ${width}w`).join(', ')} sizes="(min-width: 1024px) 600px, 100vw"
                alt={`${name}, photo ${position + 1}`} loading={position ? 'lazy' : 'eager'} decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        {many && <>
          <button type="button" aria-label="Previous photo" className={`${arrow} left-3 hidden bg-white/90 hover:bg-white sm:grid`} onClick={() => show(index - 1)}><ChevronLeft size={22} /></button>
          <button type="button" aria-label="Next photo" className={`${arrow} right-3 hidden bg-white/90 hover:bg-white sm:grid`} onClick={() => show(index + 1)}><ChevronRight size={22} /></button>
        </>}
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-2 rounded bg-navy/80 px-3 py-1.5 text-base text-white"><Expand size={16} aria-hidden="true" />{index + 1} / {images.length}</span>
      </div>
      {many && (
        <div className="hide-scrollbar mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((image, position) => (
            <button key={image} type="button" aria-label={`Show photo ${position + 1}`} aria-current={position === index} onClick={() => show(position)}
              className={`h-20 w-16 shrink-0 overflow-hidden rounded transition-opacity ${position === index ? 'ring-2 ring-gold-deep ring-offset-2' : 'opacity-65 hover:opacity-100'}`}>
              <img src={imageUrl(image, 160)} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} aria-label={`${name}, full size photo`} className="lightbox m-0 h-full max-h-none w-full max-w-none bg-transparent p-4"
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="pointer-events-none flex h-full items-center justify-center">
          <img src={imageUrl(images[index], 1600)} alt={`${name}, photo ${index + 1}`} className="pointer-events-auto max-h-full max-w-full rounded object-contain" />
        </div>
        <button type="button" aria-label="Close photo" className="absolute right-4 top-4 grid h-12 w-12 place-items-center rounded-full bg-navy text-white hover:bg-gold hover:text-navy" onClick={() => dialog.current?.close()}><X size={24} /></button>
        {many && <>
          <button type="button" aria-label="Previous photo" className={`${arrow} left-3 bg-navy text-white hover:bg-gold hover:text-navy`} onClick={() => show(index - 1)}><ChevronLeft size={24} /></button>
          <button type="button" aria-label="Next photo" className={`${arrow} right-3 bg-navy text-white hover:bg-gold hover:text-navy`} onClick={() => show(index + 1)}><ChevronRight size={24} /></button>
        </>}
      </dialog>
    </div>
  );
}
