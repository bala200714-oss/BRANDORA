import { Image } from 'lucide-react';

const FUNCTION_GALLERY_ITEMS = [
  {
    id: 'func-birthday',
    category: 'Birthday',
    title: 'Milestone Celebrations',
    description: 'Vibrant candid coverage for intimate and grand birthday gatherings.',
  },
  {
    id: 'func-engagement',
    category: 'Engagement',
    title: 'Ring Ceremony & Portraits',
    description: 'Refined editorial framing of your official commitment.',
  },
  {
    id: 'func-family',
    category: 'Family Functions',
    title: 'Generational Gatherings',
    description: 'Warm, natural portraits celebrating family bonds and togetherness.',
  },
  {
    id: 'func-traditional',
    category: 'Traditional Events',
    title: 'Cultural & Ritual Heritage',
    description: 'Respectful, detail-rich documentation of timeless traditions.',
  },
];

/**
 * Section 4: Function Photography
 * Gallery grid for milestone events in the dark luxury visual style.
 */
export default function Functions() {
  return (
    <section
      id="functions"
      className="border-b border-[#292929] bg-[#121212] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#292929] pb-8 md:flex-row md:items-end">
          <div>
            <p className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]">
              Celebrations
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal tracking-wide text-[#FFFFFF] sm:text-5xl">
              Function Photography
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm leading-relaxed text-[#B8B8B8]">
            Dedicated event coverage tailored for family milestones, cultural
            ceremonies, and private gatherings.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {FUNCTION_GALLERY_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group border border-[#292929] bg-[#191919] transition-colors duration-300 hover:border-[#FD9007]/60"
            >
              <div className="flex aspect-[16/10] w-full flex-col items-center justify-center border-b border-[#292929] bg-[#080808] p-6 text-center">
                <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#FD9007]/30 bg-[#121212]">
                  <Image className="h-5 w-5 text-[#FD9007]" strokeWidth={1.25} />
                </div>
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
                  {item.category}
                </span>
                <p className="mt-1.5 font-sans text-xs text-[#B8B8B8]/80">
                  Event gallery placeholder
                </p>
              </div>

              <div className="p-6">
                <h3 className="font-serif text-2xl font-normal text-[#FFFFFF] transition-colors group-hover:text-[#FFB13B]">
                  {item.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-[#B8B8B8]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
