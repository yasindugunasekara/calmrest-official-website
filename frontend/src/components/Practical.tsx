import { practical } from '../../seo/facts.js';

export default function Practical() {
  return (
    <dl>
      {practical.map(([name, value]) => (
        <div key={name} className="flex justify-between gap-6 border-b border-sand py-3.5"><dt className="shrink-0 text-stone-650">{name}</dt><dd className="text-right font-semibold">{value}</dd></div>
      ))}
    </dl>
  );
}
