import { Phone } from 'lucide-react';
import brandoraLogo from '../assets/brandora-logo.png';
import {
  INSTAGRAM_ACCOUNTS,
  WHATSAPP_BASE_URL,
  WHATSAPP_DISPLAY,
} from '../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

function InstagramIcon({ className = 'h-4 w-4' }) {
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

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Marketing', href: '#digital-marketing' },
  { label: 'Wedding', href: '#wedding' },
  { label: 'Functions', href: '#functions' },
  { label: 'Car Delivery', href: '#car-delivery' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Section 8: Footer
 * Official BRANDORA logo, navigation, social links, copyright, and future 3D license attribution.
 */
export default function Footer() {
  return (
    <footer className="bg-[#080808] py-16 text-[#B8B8B8]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[#292929] pb-12 md:grid-cols-12">
          {/* Brand Logo & Tagline */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <img
                src={brandoraLogo}
                alt="BRANDORA — Made to Stand Out"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </a>
            <p className="mt-4 font-serif text-lg italic text-[#FFB13B]">
              &ldquo;Capturing Moments, Creating Memories&rdquo;
            </p>
            <p className="mt-3 max-w-sm font-sans text-xs leading-relaxed text-[#B8B8B8]/80">
              Wedding Photography, Function Photography, Reel Making, and
              Advertisement Videos.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FFB13B]">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 font-sans text-[11px] uppercase tracking-[0.2em]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#FFB13B]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3">
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FFB13B]">
              Connect
            </p>
            <div className="mt-4 space-y-3 font-sans text-xs">
              <a
                href={WHATSAPP_BASE_URL}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2.5 transition-colors hover:text-[#FFB13B]"
              >
                <Phone className="h-4 w-4 text-[#FD9007]" strokeWidth={1.25} />
                <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
              </a>
              {INSTAGRAM_ACCOUNTS.map((account) => (
                <a
                  key={account.handle}
                  href={account.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-[#FFB13B]"
                >
                  <InstagramIcon className="h-4 w-4 text-[#FD9007]" />
                  <span>Instagram ({account.handle})</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Future 3D Model Attribution */}
        <div className="mt-8 flex flex-col justify-between gap-4 font-sans text-[11px] text-[#B8B8B8]/70 sm:flex-row sm:items-center">
          <p>&copy; {CURRENT_YEAR} BRANDORA STUDIO. All rights reserved.</p>
          <p>
            3D Camera Model: &ldquo;Canon EOS 5D Mark IV&rdquo; by{' '}
            <a
              href="https://sketchfab.com/3d-models/canon-eos-5d-mark-iv-33001ed6f05042d89ac8690ffaaed0a4"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#292929] underline-offset-4 transition-colors hover:text-[#FFB13B]"
            >
              RAW
            </a>{' '}
            (
            <a
              href="http://creativecommons.org/licenses/by/4.0/"
              target="_blank"
              rel="noreferrer"
              className="underline decoration-[#292929] underline-offset-4 transition-colors hover:text-[#FFB13B]"
            >
              CC-BY-4.0
            </a>
            ).
          </p>
        </div>
      </div>
    </footer>
  );
}
