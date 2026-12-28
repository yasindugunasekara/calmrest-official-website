import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Photo from './Photo';

/** Shared frame for sign in, registration and password recovery. */
export default function AuthShell({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="relative hidden lg:block"><Photo name="house-night" alt="Calm Rest lit up at night" eager sizes="50vw" className="absolute inset-0 h-full w-full object-cover" /></div>
      <div className="flex flex-col px-5 py-5 sm:px-10">
        <Link to="/" className="inline-flex min-h-11 items-center gap-2 self-start text-stone-650 hover:text-navy"><ArrowLeft size={18} aria-hidden="true" />Calm Rest home</Link>
        <div className="m-auto w-full max-w-[26rem] py-8">
          <h1 className="title">{title}</h1>
          {intro && <p className="mt-3 text-stone-650">{intro}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  );
}
