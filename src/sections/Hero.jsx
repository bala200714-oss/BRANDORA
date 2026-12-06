import { ArrowRight, Camera, Image } from 'lucide-react';
import brandoraWordmark from '../assets/brandora-wordmark.png';
import Button from '../components/Button';
import CameraStaticFallback from '../components/CameraStaticFallback';

/**
 * Section 1: Hero / Landing
 * Full-screen dark luxury hero with the official BRANDORA wordmark,
 * tagline, CTAs, and reserved right-side stage for the persistent 3D DSLR camera.
 */
export default function Hero({
  cameraLoaded = false,
  loadProgress = 0,
  webglStatus = 'ready',
}) {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[#292929] bg-[#080808] pt-20"
    >
      {/* Background Wedding Photograph Placeholder */}
      <div
        className="pointer-events-none absolute inset-0 z-0 flex items-end justify-start bg-[#080808] p-6 sm:p-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(253,144,7,0.06),transparent_55%)]" />
        <div className="relative flex items-center gap-2 border border-[#292929] bg-[#191919]/85 px-3 py-1.5 font-sans text-[10px] uppercase tracking-[0.25em] text-[#B8B8B8]/80">
          <Image className="h-3.5 w-3.5 text-[#FD9007]/85" />
          <span>Hero Wedding Photograph Placeholder — /public/images/</span>
        </div>
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-6 py-12 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-24">
        {/* Left: Brand Identity & CTA */}
        <div className="lg:col-span-7">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.38em] text-[#FD9007]">
            Luxury Photography &amp; Cinema
          </p>

          <h1 className="mt-5">
            <span className="sr-only">BRANDORA</span>
            <img
              src={brandoraWordmark}
              alt="BRANDORA"
              className="h-auto w-full max-w-[280px] object-contain sm:max-w-[380px] lg:max-w-[460px]"
            />
          </h1>

          <p className="mt-6 max-w-xl font-serif text-2xl font-normal italic tracking-wide text-[#FFB13B] sm:text-[1.75rem]">
            &ldquo;Capturing Moments, Creating Memories&rdquo;
          </p>

          <p className="mt-6 max-w-lg font-sans text-sm leading-relaxed text-[#B8B8B8] sm:text-base">
            Editorial wedding stories, timeless function portraits, and
            cinematic films crafted with understated luxury and an eye for
            fleeting emotion.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button href="#wedding" variant="primary">
              Explore Our Work
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#contact" variant="outline">
              Book a Session
            </Button>
          </div>
        </div>

        {/* Right: Reserved Stage for Persistent 3D DSLR Camera */}
        <div className="flex min-h-[240px] items-center justify-center sm:min-h-[320px] lg:col-span-5 lg:min-h-[460px] lg:justify-end">
          {webglStatus === 'unavailable' || webglStatus === 'error' ? (
            <CameraStaticFallback />
          ) : (
            !cameraLoaded && (
              <div
                className="flex w-full max-w-[260px] flex-col items-center justify-center border border-[#292929]/80 bg-[#121212]/70 px-6 py-6 text-center"
                role="status"
                aria-label="Loading 3D camera model"
              >
                <Camera
                  className="mb-3 h-5 w-5 animate-pulse text-[#FD9007]"
                  strokeWidth={1.35}
                />
                <p className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#FFFFFF]">
                  Loading 3D Camera
                </p>
                <div className="mt-3 h-1 w-full overflow-hidden bg-[#292929]">
                  <div
                    className="bg-brand-gradient h-full transition-all duration-200"
                    style={{ width: `${Math.max(8, loadProgress)}%` }}
                  />
                </div>
                <p className="mt-2 font-sans text-[10px] tracking-[0.2em] text-[#B8B8B8]">
                  {loadProgress}%
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
