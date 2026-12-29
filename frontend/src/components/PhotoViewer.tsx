import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface ViewerPhoto { src: string; alt: string }

/** Full-screen photos. The whole photo always fits the screen: swipe on phones, arrows or arrow keys elsewhere. */
export default function PhotoViewer({ label, photos, start, onClose }: { label: string; photos: ViewerPhoto[]; start: number; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const many = photos.length > 1;

  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
    const element = track.current;
    element?.scrollTo({ left: start * element.clientWidth, behavior: 'instant' });
  }, [start]);

  function show(next: number) {
    const element = track.current;
    if (!element || next < 0 || next >= photos.length) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: calm ? 'instant' : 'smooth' });
  }
  const close = () => dialog.current?.close();
  const button = 'grid h-12 w-12 place-items-center rounded-full text-white transition-colors hover:bg-gold hover:text-navy disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-white';

  return (
    <dialog ref={dialog} aria-label={label} onClose={onClose} className="lightbox m-0 h-dvh max-h-none w-full max-w-none flex-col bg-transparent p-0 text-white open:flex"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') { event.preventDefault(); show(index - 1); }
        if (event.key === 'ArrowRight') { event.preventDefault(); show(index + 1); }
      }}>
      <div className="flex shrink-0 items-center gap-1 py-1.5 pl-5 pr-2">
        <p aria-live="polite" className="mr-auto tabular-nums">{many && `${index + 1} of ${photos.length}`}</p>
        {many && <>
          <button type="button" aria-label="Previous photo" className={button} disabled={index === 0} onClick={() => show(index - 1)}><ChevronLeft size={26} aria-hidden="true" /></button>
          <button type="button" aria-label="Next photo" className={button} disabled={index === photos.length - 1} onClick={() => show(index + 1)}><ChevronRight size={26} aria-hidden="true" /></button>
        </>}
        <button type="button" aria-label="Close photos" className={button} onClick={close}><X size={26} aria-hidden="true" /></button>
      </div>
      <div ref={track} className="hide-scrollbar flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overscroll-contain"
        onScroll={(event) => { const { scrollLeft, clientWidth } = event.currentTarget; if (clientWidth) setIndex(Math.round(scrollLeft / clientWidth)); }}>
        {photos.map(({ src, alt }, position) => (
          <div key={src} className="flex h-full w-full shrink-0 snap-center snap-always items-center justify-center px-3 pb-4"
            onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
            <img src={src} alt={alt} loading={Math.abs(position - start) < 2 ? 'eager' : 'lazy'} decoding="async" className="max-h-full max-w-full rounded object-contain" />
          </div>
        ))}
      </div>
    </dialog>
  );
}
