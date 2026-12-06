import { Suspense, lazy, useCallback, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import DigitalMarketing from './sections/DigitalMarketing';
import CinematicQuote from './sections/CinematicQuote';
import Wedding from './sections/Wedding';
import Functions from './sections/Functions';
import Reels from './sections/Reels';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

const Camera3D = lazy(() => import('./components/Camera3D'));

/**
 * Root application assembling the BRANDORA STUDIO sections and single persistent 3D canvas:
 * 1. Hero -> 2. About -> 3. Digital Marketing -> 4. Cinematic Quote ->
 * 5. Wedding -> 6. Functions -> 7. Car Delivery Videography -> 8. Contact -> 9. Footer
 */
export default function App() {
  const [cameraLoaded, setCameraLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [webglStatus, setWebglStatus] = useState('ready');

  const handleProgress = useCallback((pct) => {
    if (pct < 0) {
      setWebglStatus('error');
      return;
    }
    setLoadProgress(pct);
  }, []);

  return (
    <div className="min-h-screen bg-[#080808] text-[#FFFFFF]">
      <Navbar />

      {/* Single persistent WebGL canvas shared across scroll sections */}
      <Suspense fallback={null}>
        <Camera3D
          onLoadChange={setCameraLoaded}
          onProgress={handleProgress}
          onStatusChange={setWebglStatus}
        />
      </Suspense>

      <main>
        <Hero
          cameraLoaded={cameraLoaded}
          loadProgress={loadProgress}
          webglStatus={webglStatus}
        />
        <About />
        <DigitalMarketing />
        <CinematicQuote />
        <Wedding />
        <Functions />
        <Reels />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
