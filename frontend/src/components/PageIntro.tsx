import type { ReactNode } from 'react';
import Photo from './Photo';

/** Opening block for every page except the home page. */
export default function PageIntro({ title, children, photo, alt }: {
  title: string; children: ReactNode; photo: string; alt: string;
}) {
  return (
    <header className="wrap grid gap-10 pb-16 pt-10 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-6 lg:pb-4">
        <h1 className="display">{title}</h1>
        <div className="lead mt-6 max-w-[34rem]">{children}</div>
      </div>
      <div className="photo aspect-[4/3] lg:col-span-6">
        <Photo name={photo} alt={alt} eager sizes="(min-width: 1024px) 570px, 100vw" />
      </div>
    </header>
  );
}
