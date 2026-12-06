import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Lightformer,
  useProgress,
} from '@react-three/drei';
import * as THREE from 'three';
import CameraModel from './CameraModel';
import CameraScrollAnimation from './CameraScrollAnimation';

/**
 * Checks whether WebGL is supported in the current browser context.
 */
function checkWebGLSupport() {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') ||
          canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Error boundary protecting the website if the GLB fails to load or WebGL crashes.
 */
class CameraErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    if (this.props.onError) {
      this.props.onError();
    }
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

/**
 * Reports real GLB loading percentage from Drei's DefaultLoadingManager.
 */
function ProgressTracker({ onProgress }) {
  const { progress, errors } = useProgress();

  useEffect(() => {
    if (onProgress) {
      onProgress(Math.round(progress));
    }
  }, [progress, onProgress]);

  useEffect(() => {
    if (errors?.length && onProgress) {
      onProgress(-1);
    }
  }, [errors, onProgress]);

  return null;
}

/**
 * Modulates the subtle BRANDORA orange (#FD9007) rim light intensity from scroll state
 * without triggering React re-renders.
 */
function CinematicRimLight({ scrollStateRef }) {
  const lightRef = useRef(null);

  useFrame((_, delta) => {
    const light = lightRef.current;
    if (!light) return;
    const targetIntensity = scrollStateRef.current.rimIntensity ?? 1.35;
    light.intensity = THREE.MathUtils.lerp(
      light.intensity,
      targetIntensity,
      Math.min(1, delta * 5.5)
    );
  });

  return (
    <directionalLight
      ref={lightRef}
      position={[-4.5, 2.5, -3.5]}
      intensity={1.35}
      color="#FD9007"
    />
  );
}

/**
 * Persistent single-canvas 3D DSLR camera overlay driven by scroll position.
 * Uses procedural Lightformer studio reflections so there are zero external CDN calls.
 */
export default function Camera3D({
  onLoadChange,
  onProgress,
  onStatusChange,
}) {
  const containerRef = useRef(null);
  const scrollStateRef = useRef({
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
  });

  const [webglReady] = useState(() => checkWebGLSupport());
  const [viewportMode, setViewportMode] = useState(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 768) return 'mobile';
    if (window.innerWidth < 1024) return 'tablet';
    return 'desktop';
  });
  const [isTouchDevice, setIsTouchDevice] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(pointer: coarse)').matches
      : false
  );
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const isLowEndMobile =
    viewportMode === 'mobile' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.deviceMemory === 'number' &&
    navigator.deviceMemory <= 2;

  const canRender3D = webglReady && !isLowEndMobile;

  useEffect(() => {
    if (onStatusChange) {
      onStatusChange(canRender3D ? 'ready' : 'unavailable');
    }
  }, [canRender3D, onStatusChange]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setViewportMode('mobile');
      else if (window.innerWidth < 1024) setViewportMode('tablet');
      else setViewportMode('desktop');
    };

    const pointerQuery = window.matchMedia('(pointer: coarse)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const handlePointerChange = (e) => setIsTouchDevice(e.matches);
    const handleMotionChange = (e) => setReducedMotion(e.matches);

    window.addEventListener('resize', handleResize, { passive: true });
    pointerQuery.addEventListener('change', handlePointerChange);
    motionQuery.addEventListener('change', handleMotionChange);

    return () => {
      window.removeEventListener('resize', handleResize);
      pointerQuery.removeEventListener('change', handlePointerChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  if (!canRender3D) {
    return null;
  }

  const isMobile = viewportMode === 'mobile';

  return (
    <CameraErrorBoundary
      onError={() => {
        if (onStatusChange) onStatusChange('error');
      }}
    >
      <CameraScrollAnimation
        scrollStateRef={scrollStateRef}
        containerRef={containerRef}
        viewportMode={viewportMode}
        reducedMotion={reducedMotion}
      />

      <div
        ref={containerRef}
        className="pointer-events-none fixed inset-0 z-20"
        aria-hidden="true"
      >
        <Canvas
          shadows={!isMobile}
          dpr={isMobile ? [1, 1.25] : [1, 2]}
          camera={{ position: [0, 0.15, 6.2], fov: 36, near: 0.1, far: 50 }}
          gl={{
            alpha: true,
            antialias: !isMobile,
            powerPreference: isMobile ? 'low-power' : 'high-performance',
            toneMappingExposure: 1.08,
          }}
        >
          <ProgressTracker onProgress={onProgress} />

          {/* Soft cinematic key, fill, and warm Brandora orange rim lights */}
          <ambientLight intensity={0.4} />
          <directionalLight
            position={[4.5, 5.5, 5]}
            intensity={2.1}
            color="#fff6eb"
            castShadow={!isMobile}
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <CinematicRimLight scrollStateRef={scrollStateRef} />
          <spotLight
            position={[0.5, 4.5, -4]}
            angle={0.45}
            penumbra={0.8}
            intensity={1.65}
            color="#FFB13B"
          />

          <Suspense fallback={null}>
            {/* Self-contained procedural studio reflection environment */}
            <Environment resolution={256}>
              <group rotation={[-Math.PI / 3, 0, 0]}>
                <Lightformer
                  form="rect"
                  intensity={1.45}
                  position={[0, 5, -2]}
                  scale={[10, 4, 1]}
                  color="#ffffff"
                />
                <Lightformer
                  form="rect"
                  intensity={1.35}
                  position={[-6, 1, 2]}
                  rotation={[0, Math.PI / 2, 0]}
                  scale={[6, 3, 1]}
                  color="#FD9007"
                />
                <Lightformer
                  form="rect"
                  intensity={0.95}
                  position={[6, 2, 1]}
                  rotation={[0, -Math.PI / 2, 0]}
                  scale={[6, 3, 1]}
                  color="#f5efe6"
                />
              </group>
            </Environment>

            <CameraModel
              scrollStateRef={scrollStateRef}
              mouseEnabled={!isTouchDevice && !isMobile}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              onLoaded={() => {
                if (onLoadChange) onLoadChange(true);
              }}
            />

            {!isMobile && (
              <ContactShadows
                position={[0, -1.55, 0]}
                opacity={0.32}
                scale={10}
                blur={2.4}
                far={4}
                color="#000000"
              />
            )}
          </Suspense>
        </Canvas>
      </div>
    </CameraErrorBoundary>
  );
}
