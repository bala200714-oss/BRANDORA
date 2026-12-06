import { Camera, Film, Sparkles, Video } from 'lucide-react';

const STUDIO_SERVICES = [
  {
    number: '01',
    title: 'Wedding Photography',
    description:
      'Complete multi-day wedding documentation covering pre-wedding sessions, rituals, candid emotions, couple portraits, and reception celebrations.',
    icon: Camera,
  },
  {
    number: '02',
    title: 'Function Photography',
    description:
      'Refined event coverage for engagements, milestone birthdays, family gatherings, and traditional ceremonies with natural, timeless framing.',
    icon: Sparkles,
  },
  {
    number: '03',
    title: 'Reel Making',
    description:
      'Dynamic vertical storytelling and fast-paced editorial reels tailored for Instagram, capturing energy, style, and standout moments.',
    icon: Video,
  },
  {
    number: '04',
    title: 'Advertisement Videos',
    description:
      'Cinematic commercial productions and brand films designed to elevate products, hospitality spaces, and creative campaigns.',
    icon: Film,
  },
];

/**
 * Section 6: Our Services
 * Showcases the studio's four core offerings in a clean luxury grid.
 */
export default function Services() {
  return (
    <section
      id="services"
      className="border-b border-[#292929] bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]">
            What We Offer
          </p>
          <h2 className="mt-3 font-serif text-4xl font-normal tracking-wide text-[#FFFFFF] sm:text-5xl">
            Our Services
          </h2>
          <p className="mt-4 font-sans text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
            Bespoke photography and film production tailored to personal
            milestones and modern visual brands.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STUDIO_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.number}
                className="group flex flex-col justify-between border border-[#292929] bg-[#191919] p-7 transition-colors duration-300 hover:border-[#FD9007]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-normal text-[#FFB13B]">
                      {service.number}
                    </span>
                    <Icon
                      className="h-5 w-5 text-[#FD9007]"
                      strokeWidth={1.25}
                    />
                  </div>

                  <h3 className="mt-8 font-serif text-2xl font-normal text-[#FFFFFF]">
                    {service.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#B8B8B8]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#292929] pt-4">
                  <a
                    href="#contact"
                    className="font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-[#FD9007] transition-colors hover:text-[#FFB13B]"
                  >
                    Enquire Now &rarr;
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
