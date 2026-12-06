import {
  BookOpen,
  Camera,
  Gift,
  HardDrive,
  Heart,
  MessageCircle,
  Sparkles,
  Video,
} from 'lucide-react';
import Button from '../components/Button';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

const WEDDING_PACKAGES = [
  {
    name: 'BASIC PACKAGE',
    price: '₹29,999',
    highlighted: false,
    features: [
      { label: 'Traditional Photography', icon: Camera },
      { label: 'Traditional Videography', icon: Video },
      { label: 'Album (approximately 250 photos)', icon: BookOpen },
      { label: 'Video in Pendrive', icon: HardDrive },
    ],
    complimentary: ['1 Photo Frame'],
  },
  {
    name: 'STANDARD PACKAGE',
    price: '₹59,999',
    highlighted: false,
    features: [
      { label: 'Traditional Photography', icon: Camera },
      { label: 'Traditional Videography', icon: Video },
      { label: 'Candid Photography', icon: Sparkles },
      { label: 'Pre or Post Wedding Photoshoot', icon: Heart },
      { label: 'Album (approximately 300 photos)', icon: BookOpen },
      { label: 'Video in Pendrive', icon: HardDrive },
    ],
    complimentary: ['2 Photo Frames', 'Calendar'],
  },
  {
    name: 'PREMIUM PACKAGE',
    price: '₹79,999',
    highlighted: true,
    features: [
      { label: 'Traditional Photography', icon: Camera },
      { label: 'Traditional Videography', icon: Video },
      { label: 'Candid Photography', icon: Sparkles },
      { label: 'Candid Videography', icon: Video },
      { label: 'Pre or Post Wedding Photoshoot', icon: Heart },
      { label: '2 Albums (approximately 300 + 50 photos)', icon: BookOpen },
      { label: 'Video in Pendrive', icon: HardDrive },
    ],
    complimentary: ['2 Photo Frames', 'Calendar'],
  },
];

/**
 * Section 5: Wedding Photography Packages
 * Displays Basic, Standard, and Premium wedding photography packages.
 */
export default function Wedding() {
  return (
    <section
      id="wedding"
      className="border-b border-[#292929] bg-[#080808] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]">
              Wedding Collections
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-wide text-[#FFFFFF] sm:text-5xl">
              Wedding Photography{' '}
              <span className="italic text-[#FFB13B]">Packages</span>
            </h2>
          </div>
          <p className="font-serif text-xl italic tracking-wide text-[#FFB13B] sm:text-2xl">
            Capture. Create. Cherish.
          </p>
        </div>

        {/* Wedding Packages Grid (Side-by-side on desktop, stacked on mobile) */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {WEDDING_PACKAGES.map((pkg) => {
            const bookPackageUrl = buildWhatsAppEnquiryUrl({
              service: `Wedding Photography — ${pkg.name}`,
              price: pkg.price,
            });

            return (
              <article
                key={pkg.name}
                className={`relative flex flex-col justify-between border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${
                  pkg.highlighted
                    ? 'border-[#FD9007] bg-[#191919]'
                    : 'border-[#292929] bg-[#191919] hover:border-[#FD9007]/60'
                }`}
              >
                {pkg.highlighted && (
                  <span className="bg-brand-gradient absolute top-0 right-6 -translate-y-1/2 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#080808]">
                    Signature Choice
                  </span>
                )}

                <div>
                  {/* Package Name & Price */}
                  <div className="border-b border-[#292929] pb-6">
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                      {pkg.name}
                    </p>
                    <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-[#FFFFFF] sm:text-5xl">
                      {pkg.price}
                    </p>
                  </div>

                  {/* Package Features */}
                  <ul className="mt-6 space-y-3.5">
                    {pkg.features.map((feature) => {
                      const FeatureIcon = feature.icon;
                      return (
                        <li
                          key={feature.label}
                          className="flex items-start gap-3 font-sans text-sm text-[#B8B8B8]"
                        >
                          <FeatureIcon
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#FD9007]"
                            strokeWidth={1.4}
                          />
                          <span>{feature.label}</span>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Complimentary Gifts Area */}
                  <div className="mt-8 border border-[#FD9007]/30 bg-[#121212] p-4">
                    <div className="flex items-center gap-2 font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[#FFB13B]">
                      <Gift className="h-3.5 w-3.5 text-[#FD9007]" />
                      <span>Complimentary</span>
                    </div>
                    <ul className="mt-2.5 space-y-1.5 font-sans text-sm text-[#FFFFFF]">
                      {pkg.complimentary.map((gift) => (
                        <li key={gift} className="flex items-center gap-2">
                          <span className="h-1 w-1 rounded-full bg-[#FD9007]" />
                          <span>{gift}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Book Package CTA */}
                <div className="mt-8">
                  <Button
                    href={bookPackageUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant={pkg.highlighted ? 'primary' : 'outline'}
                    className="w-full"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Book This Package
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
