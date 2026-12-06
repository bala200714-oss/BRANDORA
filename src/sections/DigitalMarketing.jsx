import {
  BarChart3,
  Briefcase,
  Check,
  Clapperboard,
  Compass,
  Image as ImageIcon,
  Layers,
  MapPin,
  Megaphone,
  MessageCircle,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import Button from '../components/Button';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

const REELS_PACKAGES = [
  {
    name: 'Starter',
    deliverable: '1 Reel (Shoot + Edit)',
    price: '₹1,500',
    featured: false,
  },
  {
    name: 'Basic',
    deliverable: '3 Reels',
    price: '₹3,000',
    featured: false,
  },
  {
    name: 'Standard',
    deliverable: '5 Reels',
    price: '₹4,800',
    featured: false,
  },
  {
    name: 'Premium',
    deliverable: '8 Reels',
    price: '₹7,800',
    featured: true,
  },
  {
    name: 'Business',
    deliverable: '12 Reels',
    price: '₹11,800',
    featured: false,
  },
];

const REELS_INCLUDED = [
  'Cinematic Camera Shots',
  'Video Editing',
  'Colour Grading',
  'Background Music',
  'Basic Transitions',
  'Instagram-Ready Export',
];

const OTHER_MARKETING_SERVICES = [
  {
    name: 'Social Media Poster Design',
    price: '₹299',
    icon: ImageIcon,
  },
  {
    name: 'Festival Poster Design',
    price: '₹399',
    icon: Sparkles,
  },
  {
    name: 'Logo Design',
    price: '₹999+',
    icon: Palette,
  },
  {
    name: 'Business Profile Design',
    price: '₹499',
    icon: Briefcase,
  },
  {
    name: 'Meta Ads Campaign Setup',
    price: '₹999',
    icon: Megaphone,
  },
  {
    name: 'Meta Ads Management',
    price: '₹2,499/month',
    icon: TrendingUp,
  },
  {
    name: 'Google Business Profile',
    price: '₹999',
    icon: MapPin,
  },
  {
    name: 'Content Strategy',
    price: '₹1,499',
    icon: Compass,
  },
  {
    name: 'Social Media Audit',
    price: '₹999',
    icon: BarChart3,
  },
];

/**
 * Section 3: Digital Marketing & Creative Solutions
 * Showcases Instagram Reels Video Shoot packages and Other Digital Marketing Services.
 */
export default function DigitalMarketing() {
  const customQuoteUrl = buildWhatsAppEnquiryUrl({
    service: 'Digital Marketing & Creative Solutions — Custom Quote',
  });

  return (
    <section
      id="digital-marketing"
      className="border-b border-[#292929] bg-[#080808] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]">
              Growth &amp; Content Studio
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-wide text-[#FFFFFF] sm:text-5xl">
              Digital Marketing &amp;{' '}
              <span className="italic text-[#FFB13B]">Creative Solutions</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
            Creative content. Powerful presence. Meaningful growth.
          </p>
        </div>

        {/* Category A: Instagram Reels Video Shoot */}
        <div className="mt-14">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#FD9007]/40 bg-[#191919]">
                <Clapperboard
                  className="h-5 w-5 text-[#FD9007]"
                  strokeWidth={1.35}
                />
              </div>
              <div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                  Category 01
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] sm:text-3xl">
                  Instagram Reels Video Shoot
                </h3>
              </div>
            </div>
            <p className="font-sans text-xs text-[#B8B8B8]/80 lg:hidden">
              Swipe to compare all 5 packages &rarr;
            </p>
          </div>

          {/* 5 Pricing Cards (Swipeable on mobile, 5 columns on desktop) */}
          <div className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 sm:gap-5 lg:grid lg:grid-cols-5 lg:overflow-visible lg:pb-0">
            {REELS_PACKAGES.map((pkg) => {
              const packageWaUrl = buildWhatsAppEnquiryUrl({
                service: `Instagram Reels Video Shoot — ${pkg.name} (${pkg.deliverable})`,
                price: pkg.price,
              });

              return (
                <article
                  key={pkg.name}
                  className={`group relative flex min-w-[245px] shrink-0 snap-start flex-col justify-between border p-6 transition-all duration-300 hover:-translate-y-1 sm:min-w-[260px] lg:min-w-0 ${
                    pkg.featured
                      ? 'border-[#FD9007] bg-[#191919]'
                      : 'border-[#292929] bg-[#191919] hover:border-[#FD9007]/60'
                  }`}
                >
                  {pkg.featured && (
                    <span className="bg-brand-gradient absolute top-0 right-5 -translate-y-1/2 px-3 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-[#080808]">
                      Featured
                    </span>
                  )}

                  <div>
                    <p className="font-sans text-[11px] font-medium uppercase tracking-[0.26em] text-[#FD9007]">
                      {pkg.name}
                    </p>
                    <p className="mt-4 font-serif text-4xl font-normal tracking-tight text-[#FFFFFF]">
                      {pkg.price}
                    </p>
                    <div className="mt-4 border-t border-[#292929] pt-4">
                      <p className="font-sans text-sm font-medium text-[#FFB13B]">
                        {pkg.deliverable}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <Button
                      href={packageWaUrl}
                      target="_blank"
                      rel="noreferrer"
                      variant={pkg.featured ? 'primary' : 'outline'}
                      className="w-full px-4 py-3"
                    >
                      Enquire Now
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Separate "What's Included" Area */}
          <div className="mt-8 border border-[#292929] bg-[#121212] p-6 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="lg:max-w-xs">
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                  Every Package Covers
                </p>
                <h4 className="mt-1.5 font-serif text-2xl font-normal text-[#FFFFFF]">
                  What&apos;s Included
                </h4>
              </div>

              <ul className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {REELS_INCLUDED.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-sans text-sm text-[#B8B8B8]"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[#FD9007]/40 bg-[#191919]">
                      <Check
                        className="h-3 w-3 text-[#FD9007]"
                        strokeWidth={2}
                      />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Category B: Other Digital Marketing Services */}
        <div className="mt-20 border-t border-[#292929] pt-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#FD9007]/40 bg-[#191919]">
                <Layers
                  className="h-5 w-5 text-[#FD9007]"
                  strokeWidth={1.35}
                />
              </div>
              <div>
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                  Category 02
                </p>
                <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] sm:text-3xl">
                  Other Digital Marketing Services
                </h3>
              </div>
            </div>

            <Button
              href={customQuoteUrl}
              target="_blank"
              rel="noreferrer"
              variant="primary"
            >
              <MessageCircle className="h-4 w-4" />
              Get a Custom Quote
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {OTHER_MARKETING_SERVICES.map((service) => {
              const Icon = service.icon;
              const serviceWaUrl = buildWhatsAppEnquiryUrl({
                service: service.name,
                price: service.price,
              });

              return (
                <a
                  key={service.name}
                  href={serviceWaUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 border border-[#292929] bg-[#191919] p-5 transition-colors duration-300 hover:border-[#FD9007]/60"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#292929] bg-[#080808] transition-colors group-hover:border-[#FD9007]/50">
                      <Icon
                        className="h-4 w-4 text-[#FD9007]"
                        strokeWidth={1.35}
                      />
                    </div>
                    <div>
                      <h4 className="font-serif text-xl font-normal text-[#FFFFFF] transition-colors group-hover:text-[#FFB13B]">
                        {service.name}
                      </h4>
                      <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.2em] text-[#B8B8B8]/70">
                        Tap to enquire on WhatsApp
                      </p>
                    </div>
                  </div>

                  <span className="shrink-0 font-sans text-sm font-semibold text-[#FFB13B]">
                    {service.price}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
