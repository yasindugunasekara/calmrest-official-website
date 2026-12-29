import { Mail, MessageCircle, Phone } from 'lucide-react';
import { phone, phoneLabel, whatsappLabel, whatsappUrl } from '../../seo/facts.js';
import { email, mailUrl } from '../../seo/site.js';
import { trackEvent } from '../utils/analytics';

/** Every way to reach the house. Each row opens WhatsApp, the dialler or the guest's own email app. */
export default function ContactDetails({ placement }: { placement: string }) {
  const ways = [
    { Icon: MessageCircle, name: 'WhatsApp', value: whatsappLabel, href: whatsappUrl, onClick: () => trackEvent('whatsapp_click', { placement }) },
    { Icon: Phone, name: 'Mobile', value: phoneLabel, href: 'tel:' + phone },
    { Icon: Mail, name: 'Email', value: <>{email.split('@')[0]}<wbr />@{email.split('@')[1]}</>, href: mailUrl },
  ];
  return (
    <ul className="border-b border-navy/15">
      {ways.map(({ Icon, name, value, href, onClick }) => (
        <li key={name} className="border-t border-navy/15">
          <a href={href} onClick={onClick} className="group flex items-center gap-4 py-5">
            <Icon size={26} strokeWidth={1.6} className="shrink-0 text-gold-deep" aria-hidden="true" />
            <span className="min-w-0"><span className="block text-base text-stone-650">{name}</span><span className="block font-semibold underline-offset-4 [overflow-wrap:anywhere] group-hover:underline sm:text-xl">{value}</span></span>
          </a>
        </li>
      ))}
    </ul>
  );
}
