import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import founderPortrait from '../assets/founder-portrait.jpg';

gsap.registerPlugin(ScrollTrigger);

const STUDIO_PILLARS = [
  {
    title: 'Editorial Storytelling',
    description:
      'Every frame is composed with restraint and intention, letting genuine emotion and natural light lead the narrative.',
  },
  {
    title: 'Cinematic Craft',
    description:
      'From intimate ceremonies to commercial brand films, we balance timeless photography with modern motion aesthetics.',
  },
];

/**
 * Section 2: About Us
 * Editorial introduction, lead photographer portrait, and studio philosophy
 * with a scroll-synchronized lens-inspired reveal transition.
 */
export default function About() {
  const sectionRef = useRef(null);
  const ambientGlowRef = useRef(null);
  const portraitFrameRef = useRef(null);
  const portraitMediaRef = useRef(null);
  const portraitReticleRef = useRef(null);
  const eyebrowRef = useRef(null);
  const headingRef = useRef(null);
  const descriptionRef = useRef(null);
  const dividerRef = useRef(null);
  const philosophyHeaderRef = useRef(null);
  const pillarsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
        isMobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      },
      (context) => {
        const { isDesktop } = context.conditions;
        const pillarItems = pillarsRef.current
          ? Array.from(pillarsRef.current.children)
          : [];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: 'top 86%',
            end: 'top 22%',
            scrub: 0.9,
            invalidateOnRefresh: true,
          },
        });

        // Subtle warm studio rim atmosphere
        if (ambientGlowRef.current) {
          tl.fromTo(
            ambientGlowRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.65, ease: 'power2.out' },
            0
          );
        }

        // Portrait frame settle
        if (portraitFrameRef.current) {
          tl.fromTo(
            portraitFrameRef.current,
            { opacity: 0.25, y: isDesktop ? 22 : 14 },
            { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
            0.05
          );
        }

        // Creative circular aperture iris & optical focus pull on portrait
        if (portraitMediaRef.current) {
          if (isDesktop) {
            tl.fromTo(
              portraitMediaRef.current,
              {
                clipPath: 'circle(16% at 50% 44%)',
                scale: 1.07,
                filter: 'blur(3.5px) brightness(0.78)',
              },
              {
                clipPath: 'circle(100% at 50% 50%)',
                scale: 1,
                filter: 'blur(0px) brightness(1)',
                duration: 0.78,
                ease: 'power2.out',
                clearProps: 'filter',
              },
              0.08
            );
          } else {
            tl.fromTo(
              portraitMediaRef.current,
              { opacity: 0.15, scale: 1.04 },
              { opacity: 1, scale: 1, duration: 0.65, ease: 'power2.out' },
              0.08
            );
          }
        }

        // Precision circular optical reticle expands and fades out cleanly
        if (portraitReticleRef.current && isDesktop) {
          tl.fromTo(
            portraitReticleRef.current,
            { scale: 0.42, opacity: 0, rotate: -18 },
            { scale: 0.92, opacity: 0.6, rotate: 0, duration: 0.36, ease: 'power2.out' },
            0.08
          ).to(
            portraitReticleRef.current,
            { scale: 1.45, opacity: 0, rotate: 12, duration: 0.42, ease: 'power2.in' },
            0.44
          );
        }

        // Editorial right-column optical reveal
        const textTargets = [
          eyebrowRef.current,
          headingRef.current,
          descriptionRef.current,
        ].filter(Boolean);

        if (textTargets.length) {
          tl.fromTo(
            textTargets,
            {
              opacity: 0,
              y: isDesktop ? 18 : 12,
              ...(isDesktop ? { filter: 'blur(2.5px)' } : {}),
            },
            {
              opacity: 1,
              y: 0,
              ...(isDesktop ? { filter: 'blur(0px)', clearProps: 'filter' } : {}),
              stagger: 0.08,
              duration: 0.55,
              ease: 'power2.out',
            },
            0.22
          );
        }

        if (dividerRef.current) {
          tl.fromTo(
            dividerRef.current,
            { scaleX: 0, transformOrigin: 'left center' },
            { scaleX: 1, duration: 0.5, ease: 'power2.out' },
            0.42
          );
        }

        if (philosophyHeaderRef.current) {
          tl.fromTo(
            philosophyHeaderRef.current,
            { opacity: 0, y: 12 },
            { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' },
            0.48
          );
        }

        if (pillarItems.length) {
          tl.fromTo(
            pillarItems,
            { opacity: 0, y: 16 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.09,
              duration: 0.5,
              ease: 'power2.out',
            },
            0.54
          );
        }
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-b border-[#292929] bg-[#121212] py-20 sm:py-28"
    >
      {/* Subtle dark studio orange rim vignette */}
      <div
        ref={ambientGlowRef}
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(circle_at_78%_30%,rgba(253,144,7,0.06),transparent_52%)]"
        aria-hidden="true"
      />

      <div className="relative z-30 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
        {/* Left: Photographer Portrait */}
        <div ref={portraitFrameRef} className="lg:col-span-5">
          <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#292929] bg-[#191919] p-3 transition-colors duration-300 hover:border-[#FD9007]/50">
            <div className="relative h-full w-full overflow-hidden bg-[#080808]">
              <img
                ref={portraitMediaRef}
                src={founderPortrait}
                alt="BRANDORA Lead Photographer holding a Sony Alpha camera"
                className="h-full w-full object-cover object-top"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/45 via-transparent to-transparent"
                aria-hidden="true"
              />

              {/* Subtle optical aperture ring visible only during scroll focus transition */}
              <div
                ref={portraitReticleRef}
                className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0"
                aria-hidden="true"
              >
                <div className="relative h-56 w-56 rounded-full border border-[#FD9007]/45">
                  <div className="absolute inset-4 rounded-full border border-dashed border-[#FFB13B]/30" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Studio Introduction & Creative Philosophy */}
        <div className="lg:col-span-7">
          <p
            ref={eyebrowRef}
            className="font-sans text-[11px] font-medium uppercase tracking-[0.35em] text-[#FD9007]"
          >
            About The Studio
          </p>
          <h2
            ref={headingRef}
            className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-wide text-[#FFFFFF] sm:text-5xl"
          >
            Quiet Luxury in <span className="italic text-[#FFB13B]">Every Frame</span>
          </h2>

          <p
            ref={descriptionRef}
            className="mt-6 font-sans text-sm leading-relaxed text-[#B8B8B8] sm:text-base"
          >
            BRANDORA STUDIO is a creative photography and film production house
            dedicated to preserving life&apos;s defining celebrations. We
            believe the finest imagery feels effortless—honoring real
            connections, subtle details, and atmospheric light without forced
            staging.
          </p>

          <div className="mt-10 pt-8 relative">
            <div
              ref={dividerRef}
              className="absolute inset-x-0 top-0 h-px bg-[#292929]"
              aria-hidden="true"
            />
            <h3
              ref={philosophyHeaderRef}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FFB13B]"
            >
              Creative Approach &amp; Philosophy
            </h3>

            <div ref={pillarsRef} className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {STUDIO_PILLARS.map((pillar) => (
                <div key={pillar.title}>
                  <h4 className="font-serif text-2xl font-normal text-[#FD9007]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-[#B8B8B8]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
