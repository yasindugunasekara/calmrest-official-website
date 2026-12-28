import { Plus } from 'lucide-react';
import { faqs } from '../../seo/facts.js';

export default function Faq() {
  return (
    <div className="border-t border-navy/15">
      {faqs.map(([question, answer]) => (
        <details key={question} className="faq border-b border-navy/15">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-4 text-xl font-semibold leading-snug">
            {question}<Plus size={20} aria-hidden="true" className="shrink-0 text-gold-deep" />
          </summary>
          <p className="max-w-[38rem] pb-6 text-stone-650">{answer}</p>
        </details>
      ))}
    </div>
  );
}
