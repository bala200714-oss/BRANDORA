import { Camera } from 'lucide-react';

/**
 * Lightweight static fallback displayed in the Hero stage when WebGL is unavailable.
 * Kept free of Three.js imports so the 3D bundle remains cleanly lazy-loaded.
 */
export default function CameraStaticFallback() {
  return (
    <div className="flex aspect-square w-full max-w-md flex-col items-center justify-center border border-[#292929] bg-[#191919]/80 p-8 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#FD9007]/40 bg-[#080808]">
        <Camera className="h-6 w-6 text-[#FD9007]" strokeWidth={1.25} />
      </div>
      <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-[#FD9007]">
        Canon EOS 5D Mark IV
      </p>
      <p className="mt-2 font-serif text-2xl font-normal text-[#FFFFFF]">
        BRANDORA Flagship Cinema Rig
      </p>
      <p className="mt-2 max-w-xs font-sans text-xs leading-relaxed text-[#B8B8B8]/80">
        Interactive 3D camera requires WebGL support in your browser.
      </p>
    </div>
  );
}
