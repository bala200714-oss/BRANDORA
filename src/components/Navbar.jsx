import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import brandoraLogo from '../assets/brandora-logo.png';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Marketing', href: '#digital-marketing' },
  { label: 'Wedding', href: '#wedding' },
  { label: 'Functions', href: '#functions' },
  { label: 'Car Delivery', href: '#car-delivery' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Minimal, fixed dark-luxury navigation bar with official BRANDORA logo
 * and responsive mobile drawer.
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#292929] bg-[#080808]/90 backdrop-blur-md">
      <nav
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10"
        aria-label="Primary Navigation"
      >
        <a
          href="#home"
          className="flex shrink-0 items-center py-1 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FD9007]"
        >
          <img
            src={brandoraLogo}
            alt="BRANDORA — Made to Stand Out"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#B8B8B8] transition-colors duration-200 hover:text-[#FFB13B] focus-visible:outline-none focus-visible:text-[#FD9007]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center p-2 text-[#FFFFFF] transition-colors hover:text-[#FFB13B] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#FD9007] md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#292929] bg-[#080808]/95 px-6 py-6 md:hidden"
        >
          <ul className="flex flex-col gap-4">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className="block py-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-[#B8B8B8] transition-colors hover:text-[#FFB13B]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
