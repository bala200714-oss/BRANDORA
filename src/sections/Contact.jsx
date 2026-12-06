import { useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import Button from '../components/Button';
import {
  INSTAGRAM_ACCOUNTS,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY,
  buildWhatsAppEnquiryUrl,
} from '../utils/whatsapp';

function InstagramIcon({ className = 'h-5 w-5' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const EVENT_TYPES = [
  'Wedding Photography',
  'Function Photography',
  'Digital Marketing & Reels',
  'Car Delivery Videography',
  'Other',
];

/**
 * Section 8: Contact / Booking
 * Frontend booking enquiry form and direct WhatsApp & Instagram contact links.
 */
export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: 'Wedding Photography',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitted) setSubmitted(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  const whatsappPrefillUrl = buildWhatsAppEnquiryUrl({
    service: formData.eventType,
    details: `${formData.name ? `Name: ${formData.name}\n` : ''}${
      formData.phone ? `Phone: ${formData.phone}\n` : ''
    }${formData.message ? `Details: ${formData.message}` : ''}`.trim(),
  });

  return (
    <section
      id="contact"
      className="border-b border-[#292929] bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Studio Contact Details */}
        <div className="lg:col-span-5">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]">
            Bookings &amp; Enquiries
          </p>
          <h2 className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-wide text-[#FFFFFF] sm:text-5xl">
            Let&apos;s Create Something{' '}
            <span className="italic text-[#FFB13B]">Beautiful</span>
          </h2>
          <p className="mt-5 font-sans text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
            Share your celebration dates, location, and vision. Reach out
            directly on WhatsApp for quick availability checks or send an
            enquiry using the form.
          </p>

          <div className="mt-10 space-y-6 border-t border-[#292929] pt-8">
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noreferrer"
              className="flex items-start gap-4 text-[#FFFFFF] transition-colors hover:text-[#FFB13B]"
            >
              <Phone className="mt-0.5 h-5 w-5 text-[#FD9007]" strokeWidth={1.25} />
              <div>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8B8B8]">
                  WhatsApp / Phone
                </p>
                <p className="mt-1 font-sans text-base tracking-wide">
                  +91 {WHATSAPP_DISPLAY}
                </p>
              </div>
            </a>

            <div className="flex items-start gap-4 text-[#FFFFFF]">
              <InstagramIcon className="mt-0.5 h-5 w-5 shrink-0 text-[#FD9007]" />
              <div>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8B8B8]">
                  Instagram
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1">
                  {INSTAGRAM_ACCOUNTS.map((account) => (
                    <a
                      key={account.handle}
                      href={account.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-sans text-base tracking-wide text-[#FFFFFF] transition-colors hover:text-[#FFB13B]"
                    >
                      {account.handle}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8">
            <Button
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noreferrer"
              variant="outline"
            >
              <MessageCircle className="h-4 w-4 text-[#FD9007]" />
              Chat on WhatsApp
            </Button>
          </div>
        </div>

        {/* Right: Booking Enquiry Form (Frontend Only) */}
        <div className="border border-[#292929] bg-[#191919] p-6 sm:p-10 lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B8B8B8]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3 font-sans text-sm text-[#FFFFFF] placeholder:text-[#B8B8B8]/50 focus:border-[#FD9007] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B8B8B8]"
                >
                  Phone Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Your phone or WhatsApp number"
                  className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3 font-sans text-sm text-[#FFFFFF] placeholder:text-[#B8B8B8]/50 focus:border-[#FD9007] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-event-type"
                className="block font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B8B8B8]"
              >
                Event Type
              </label>
              <select
                id="contact-event-type"
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3 font-sans text-sm text-[#FFFFFF] focus:border-[#FD9007] focus:outline-none"
              >
                {EVENT_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B8B8B8]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell us about your event date, venue, and requirements..."
                className="mt-2 w-full border border-[#292929] bg-[#080808] px-4 py-3 font-sans text-sm text-[#FFFFFF] placeholder:text-[#B8B8B8]/50 focus:border-[#FD9007] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button type="submit" variant="primary">
                Prepare Enquiry
              </Button>
              <Button
                href={whatsappPrefillUrl}
                target="_blank"
                rel="noreferrer"
                variant="outline"
              >
                Send via WhatsApp
              </Button>
            </div>

            {submitted && (
              <p
                role="status"
                className="border border-[#FD9007]/45 bg-[#FD9007]/10 px-4 py-3 font-sans text-xs leading-relaxed text-[#FFB13B]"
              >
                Enquiry details prepared in your browser (frontend preview only).
                Click &ldquo;Send via WhatsApp&rdquo; above to message BRANDORA
                STUDIO directly with these details.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
