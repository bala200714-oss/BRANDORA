import { useEffect, useRef, useState } from 'react';

/**
 * Section 4: Cinematic Quote Transition
 * Full-width editorial interlude bridging Digital Marketing and Wedding Photography.
 */
export default function CinematicQuote() {
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof IntersectionObserver === 'undefined'
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="cinematic-quote"
      ref={sectionRef}
      aria-label="BRANDORA Studio Philosophy Quote"
      className="relative overflow-hidden border-b border-[#292929] bg-[#121212] py-16 sm:py-22"
    >
      {/* Subtle Cinematic Vignette & Aperture Texture */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(253,144,7,0.09)_0%,rgba(18,18,18,0.4)_50%,#080808_100%)]" />
        <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(#292929_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-10">
        <div
          className={
            isVisible ? 'animate-fade-rise' : 'opacity-0'
          }
        >
          <div className="mx-auto mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#E88912]/60" />
            <span className="font-sans text-[10px] font-medium uppercase tracking-[0.38em] text-[#FD9007]">
              Made To Stand Out
            </span>
            <span className="h-px w-10 bg-[#E88912]/60" />
          </div>

          <blockquote className="font-serif text-3xl font-normal leading-[1.2] tracking-wide text-[#FFFFFF] sm:text-5xl">
            &ldquo;Every Story Deserves to{' '}
            <span className="italic text-[#FFB13B]">Stand Out</span>.
            <br className="hidden sm:inline" /> Every Moment Deserves to Be{' '}
            <span className="italic text-[#FD9007]">Remembered</span>.&rdquo;
          </blockquote>
        </div>

        <p
          className={`mx-auto mt-6 max-w-2xl font-sans text-sm leading-relaxed text-[#B8B8B8] sm:text-base ${
            isVisible ? 'animate-fade-rise-delay' : 'opacity-0'
          }`}
        >
          From creative ideas to unforgettable memories, we bring your vision to
          life.
        </p>
      </div>
    </section>
  );
}
