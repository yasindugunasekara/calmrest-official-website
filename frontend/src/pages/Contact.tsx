import { phone, phoneLabel, whatsappUrl } from '../../seo/facts.js';
import ContactDetails from '../components/ContactDetails';
import PageIntro from '../components/PageIntro';
import { trackEvent } from '../utils/analytics';

export default function Contact() {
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
            <h2 className="title">Contact details</h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6"><ContactDetails placement="contact_details" /></div>
        </div>
      </section>
    </>
  );
}
