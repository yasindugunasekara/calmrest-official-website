import { useState } from 'react';
import { phone, phoneLabel, whatsappUrl } from '../../seo/facts.js';
import { email } from '../../seo/site.js';
import PageIntro from '../components/PageIntro';
import { API_BASE_URL, apiFetch } from '../lib/api';
import { trackEvent } from '../utils/analytics';

const empty = { fullName: '', email: '', phone: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const field = (name: keyof typeof empty) => ({
    id: name, name, value: form[name], className: 'field',
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [name]: event.target.value }),
  });

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('sending');
    setError('');
    try {
      await apiFetch(`${API_BASE_URL}/messages`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      trackEvent('generate_lead', { form_type: 'contact' });
      setForm(empty);
      setStatus('sent');
    } catch (problem) {
      setError(problem instanceof Error ? problem.message : 'Your message was not sent. Please try again.');
      setStatus('idle');
    }
  }

  return (
    <>
      <PageIntro title="Contact Calm Rest" photo="table" alt="Table with fresh flowers in soft light">
        <p>WhatsApp is the quickest way to reach us. Ask about rooms, arrival times or transport.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={whatsappUrl} className="btn-gold" onClick={() => trackEvent('whatsapp_click', { placement: 'contact' })}>Message us on WhatsApp</a>
          <a href={'tel:' + phone} className="btn-line">Call {phoneLabel}</a>
        </div>
      </PageIntro>
      <section className="section bg-cream">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 className="title">Send a message</h2>
            <p className="lead mt-5">We reply by email. You can also write to us directly.</p>
            <a href={'mailto:' + email} className="link mt-3 inline-block [overflow-wrap:anywhere]">{email}</a>
          </div>
          {status === 'sent' ? (
            <div role="status" className="page-in rounded-md bg-white p-8 lg:col-span-7 lg:col-start-6">
              <h3 className="text-3xl">Message sent</h3>
              <p className="mt-3 text-stone-650">Thank you. We will reply to the email address you gave us.</p>
              <button type="button" className="link mt-6" onClick={() => setStatus('idle')}>Send another message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
              <div><label htmlFor="fullName" className="label">Your name</label><input {...field('fullName')} type="text" autoComplete="name" maxLength={160} required /></div>
              <div><label htmlFor="email" className="label">Email</label><input {...field('email')} type="email" autoComplete="email" maxLength={254} required /></div>
              <div className="sm:col-span-2"><label htmlFor="phone" className="label">Phone or WhatsApp (optional)</label><input {...field('phone')} type="tel" autoComplete="tel" maxLength={40} /></div>
              <div className="sm:col-span-2"><label htmlFor="message" className="label">Message</label><textarea {...field('message')} rows={6} maxLength={5000} required /></div>
              {error && <p role="alert" className="text-red-700 sm:col-span-2">{error}</p>}
              <div className="sm:col-span-2"><button disabled={status === 'sending'} className="btn-dark w-full sm:w-auto">{status === 'sending' ? 'Sending…' : 'Send message'}</button></div>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
