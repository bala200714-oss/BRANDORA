import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Drives scroll-based 3D camera keyframes across all BRANDORA STUDIO sections
 * using GSAP ScrollTrigger without triggering React re-renders.
 */
export default function CameraScrollAnimation({
  scrollStateRef,
  containerRef,
  viewportMode,
  reducedMotion,
}) {
  useEffect(() => {
    const state = scrollStateRef.current;
    const container = containerRef.current;

    const scaleFactor =
      viewportMode === 'mobile'
        ? 0.46
        : viewportMode === 'tablet'
          ? 0.72
          : 1.0;

    const baseHero =
      viewportMode === 'mobile'
        ? {
            posXRatio: 0.0,
            posY: -1.36,
            posZ: -0.6,
            rotX: 0.12,
            rotY: -0.42,
            rotZ: 0.03,
            scale: 0.4,
            lensSpin: 0,
            rimIntensity: 1.35,
            opacity: 1,
          }
        : viewportMode === 'tablet'
          ? {
              posXRatio: 0.24,
              posY: 0.04,
              posZ: 0,
              rotX: 0.14,
              rotY: -0.5,
              rotZ: 0.04,
              scale: 0.76,
              lensSpin: 0,
              rimIntensity: 1.35,
              opacity: 1,
            }
          : {
              posXRatio: 0.23,
              posY: 0.04,
              posZ: 0,
              rotX: 0.14,
              rotY: -0.52,
              rotZ: 0.04,
              scale: 1.02,
              lensSpin: 0,
              rimIntensity: 1.35,
              opacity: 1,
            };

    Object.assign(state, baseHero);
    if (container) {
      container.style.opacity = String(baseHero.opacity);
    }

    if (reducedMotion) {
      return undefined;
    }

    const syncContainerOpacity = () => {
      if (container) {
        container.style.opacity = String(state.opacity);
      }
    };

    const ctx = gsap.context(() => {
      // Hero -> About: gentle lens turn toward viewer, subtle zoom-in, and side settle
      if (document.querySelector('#about')) {
        const aboutTimeline = gsap.timeline({
          onUpdate: syncContainerOpacity,
          scrollTrigger: {
            trigger: '#about',
            start: 'top 92%',
            end: 'top 18%',
            scrub: 1.05,
            invalidateOnRefresh: true,
          },
        });

        if (viewportMode === 'desktop') {
          aboutTimeline
            .fromTo(
              state,
              { ...baseHero },
              {
                posXRatio: 0.14,
                posY: 0.08,
                posZ: 1.35,
                rotX: 0.06,
                rotY: -0.08,
                rotZ: 0.01,
                scale: 1.18,
                lensSpin: 0.14,
                rimIntensity: 1.85,
                opacity: 1,
                duration: 0.45,
                ease: 'power2.inOut',
              }
            )
            .to(state, {
              posXRatio: 0.39,
              posY: 0.76,
              posZ: 0.05,
              rotX: 0.14,
              rotY: -0.36,
              rotZ: -0.03,
              scale: 0.58,
              lensSpin: 0.22,
              rimIntensity: 1.55,
              opacity: 1,
              duration: 0.55,
              ease: 'power2.out',
            });
        } else {
          // Simplified mobile/tablet transition so stacked About portrait and text stay unobstructed
          aboutTimeline
            .fromTo(
              state,
              { ...baseHero },
              {
                posXRatio: viewportMode === 'mobile' ? 0.06 : 0.18,
                posY: viewportMode === 'mobile' ? -1.15 : 0.04,
                posZ: 0.2,
                rotX: 0.08,
                rotY: -0.16,
                rotZ: 0.01,
                scale: baseHero.scale * 1.08,
                lensSpin: 0.1,
                rimIntensity: 1.65,
                opacity: 1,
                duration: 0.45,
                ease: 'power2.inOut',
              }
            )
            .to(state, {
              posXRatio: viewportMode === 'mobile' ? 0.35 : 0.42,
              posY: viewportMode === 'mobile' ? -1.35 : -0.9,
              posZ: -0.5,
              rotX: 0.12,
              rotY: -0.55,
              rotZ: -0.04,
              scale: baseHero.scale * 0.75,
              lensSpin: 0.14,
              rimIntensity: 1.35,
              opacity: 0,
              duration: 0.55,
              ease: 'power2.out',
            });
        }
      }

      const stages = [
        {
          trigger: '#digital-marketing',
          start: 'top 85%',
          end: 'top 25%',
          vars: {
            posXRatio: viewportMode === 'mobile' ? 0.34 : 0.4,
            posY: viewportMode === 'mobile' ? 1.35 : 0.92,
            posZ: -0.65,
            rotX: 0.1,
            rotY: -1.15,
            rotZ: 0.06,
            scale: 0.46 * scaleFactor,
            lensSpin: 0,
            rimIntensity: 1.35,
            opacity: viewportMode === 'mobile' ? 0.14 : 0.24,
          },
        },
        {
          trigger: '#cinematic-quote',
          start: 'top 85%',
          end: 'top 25%',
          vars: {
            posXRatio: viewportMode === 'mobile' ? 0.26 : 0.34,
            posY: viewportMode === 'mobile' ? -1.25 : 0.0,
            posZ: 0.25,
            rotX: 0.18,
            rotY: 0.48,
            rotZ: -0.04,
            scale: 0.6 * scaleFactor,
            lensSpin: 0.08,
            opacity: viewportMode === 'mobile' ? 0.18 : 0.52,
          },
        },
        {
          trigger: '#wedding',
          start: 'top 85%',
          end: 'top 25%',
          vars: {
            posXRatio: viewportMode === 'mobile' ? -0.34 : -0.4,
            posY: viewportMode === 'mobile' ? 1.38 : 0.96,
            posZ: -0.5,
            rotX: 0.12,
            rotY: 0.72,
            rotZ: 0.05,
            scale: 0.5 * scaleFactor,
            lensSpin: 0.24,
            opacity: viewportMode === 'mobile' ? 0.14 : 0.28,
          },
        },
        {
          trigger: '#functions',
          start: 'top 85%',
          end: 'top 25%',
          vars: {
            posXRatio: viewportMode === 'mobile' ? -0.34 : -0.41,
            posY: viewportMode === 'mobile' ? -1.35 : -0.68,
            posZ: -0.6,
            rotX: 0.08,
            rotY: 0.92,
            rotZ: 0.02,
            scale: 0.44 * scaleFactor,
            lensSpin: 0.28,
            opacity: viewportMode === 'mobile' ? 0.12 : 0.22,
          },
        },
        {
          trigger: '#car-delivery',
          start: 'top 85%',
          end: 'top 25%',
          vars: {
            posXRatio: viewportMode === 'mobile' ? 0.34 : 0.39,
            posY: viewportMode === 'mobile' ? -1.35 : -0.72,
            posZ: -0.5,
            rotX: 0.14,
            rotY: -0.68,
            rotZ: -0.04,
            scale: 0.46 * scaleFactor,
            lensSpin: 0.1,
            opacity: viewportMode === 'mobile' ? 0.12 : 0.24,
          },
        },
        {
          trigger: '#contact',
          start: 'top 92%',
          end: 'top 50%',
          vars: {
            posXRatio: 0.42,
            posY: -1.1,
            posZ: -0.9,
            rotX: 0.1,
            rotY: -0.8,
            rotZ: 0,
            scale: 0.36 * scaleFactor,
            lensSpin: 0,
            opacity: 0,
          },
        },
      ];

      stages.forEach((stage) => {
        if (!document.querySelector(stage.trigger)) return;
        gsap.to(state, {
          ...stage.vars,
          ease: 'power2.out',
          immediateRender: false,
          onUpdate: syncContainerOpacity,
          scrollTrigger: {
            trigger: stage.trigger,
            start: stage.start,
            end: stage.end,
            scrub: 1.15,
            invalidateOnRefresh: true,
          },
        });
      });
    });

    return () => {
      ctx.revert();
    };
  }, [scrollStateRef, containerRef, viewportMode, reducedMotion]);

  return null;
}
