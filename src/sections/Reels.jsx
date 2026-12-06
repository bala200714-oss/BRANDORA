import { Camera, Car, Film, MessageCircle, Play } from 'lucide-react';
import Button from '../components/Button';
import { buildWhatsAppEnquiryUrl } from '../utils/whatsapp';

const CAR_DELIVERY_PACKAGE = {
  name: 'Car Delivery Package',
  price: '₹3,000',
  features: [
    { label: '20 Edited Photos', icon: Camera },
    { label: '1 Cinematic Reels', icon: Film },
  ],
};

/**
 * Section 7: Car Delivery Videography
 * Single signature package (20 Edited Photos + 1 Cinematic Reels — ₹3,000)
 * paired with a video preview placeholder for future playback integration.
 */
export default function Reels() {
  const bookUrl = buildWhatsAppEnquiryUrl({
    service: 'Car Delivery Videography (20 Edited Photos + 1 Cinematic Reels)',
    price: CAR_DELIVERY_PACKAGE.price,
  });

  return (
    <section
      id="car-delivery"
      className="border-b border-[#292929] bg-[#080808] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]">
              Showroom &amp; Milestone Reels
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-wide text-[#FFFFFF] sm:text-5xl">
              Car Delivery{' '}
              <span className="italic text-[#FFB13B]">Videography</span>
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#B8B8B8]">
            Capture the excitement of your new car unveiling with crisp
            showroom portraits and a cinematic delivery reel ready to share.
          </p>
        </div>

        {/* Single Package + Video Preview Layout */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Package Card */}
          <article className="relative flex flex-col justify-between border border-[#FD9007] bg-[#191919] p-7 transition-all duration-300 hover:-translate-y-1 sm:p-10 lg:col-span-5">
            <span className="bg-brand-gradient absolute top-0 right-6 -translate-y-1/2 px-3.5 py-1 font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#080808]">
              Signature Package
            </span>

            <div>
              <div className="flex items-center gap-3 border-b border-[#292929] pb-6">
                <div className="flex h-11 w-11 items-center justify-center border border-[#FD9007]/40 bg-[#080808]">
                  <Car className="h-5 w-5 text-[#FD9007]" strokeWidth={1.35} />
                </div>
                <div>
                  <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                    {CAR_DELIVERY_PACKAGE.name}
                  </p>
                  <p className="mt-1 font-serif text-4xl font-normal tracking-tight text-[#FFFFFF] sm:text-5xl">
                    {CAR_DELIVERY_PACKAGE.price}
                  </p>
                </div>
              </div>

              <ul className="mt-7 space-y-4">
                {CAR_DELIVERY_PACKAGE.features.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <li
                      key={feature.label}
                      className="flex items-center gap-3.5 font-sans text-base text-[#FFFFFF]"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[#292929] bg-[#080808]">
                        <Icon
                          className="h-4 w-4 text-[#FD9007]"
                          strokeWidth={1.4}
                        />
                      </span>
                      <span>{feature.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-10">
              <Button
                href={bookUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                className="w-full"
              >
                <MessageCircle className="h-4 w-4" />
                Book This Package
              </Button>
            </div>
          </article>

          {/* Supporting Video Preview Placeholder */}
          <div
            data-video-slot="car-delivery-reel"
            className="group flex flex-col justify-between border border-[#292929] bg-[#191919] transition-colors duration-300 hover:border-[#FD9007]/60 lg:col-span-7"
          >
            <div className="relative flex aspect-video h-full w-full flex-col items-center justify-center border-b border-[#292929] bg-[#121212] p-8 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[#FD9007]/50 bg-[#080808] text-[#FD9007] transition-all duration-300 group-hover:border-[#FFB13B] group-hover:bg-brand-gradient group-hover:text-[#080808]">
                <Play className="ml-0.5 h-6 w-6" strokeWidth={1.5} />
              </div>

              <div className="flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                <Film className="h-3.5 w-3.5" />
                <span>Car Delivery Reel</span>
              </div>

              <p className="mt-2 font-sans text-xs text-[#B8B8B8]/80">
                Video thumbnail placeholder — /public/videos/
              </p>
            </div>

            <div className="flex items-center justify-between px-6 py-5">
              <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] transition-colors group-hover:text-[#FFB13B]">
                Showroom Unveiling &amp; Delivery Cut
              </h3>
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#FFB13B]">
                Preview Ready
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
