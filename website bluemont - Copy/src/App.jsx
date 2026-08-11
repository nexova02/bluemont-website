import { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Work from './components/Work';
import Process from './components/Process';
import BentoGrid from './components/BentoGrid';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';
import VideoBackground from './components/VideoBackground';
import { motion, useScroll, AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (loading) return;
    
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  const { scrollYProgress } = useScroll();

  return (
    <div className="relative min-h-screen text-white selection:bg-bluemont-blue selection:text-white bg-transparent">
      <CustomCursor />
      <VideoBackground />
      
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <motion.div 
            className="fixed top-0 left-0 right-0 h-1 bg-white origin-left z-50 pointer-events-none"
            style={{ scaleX: scrollYProgress }}
          />
          <Navbar />
          
          <main className="relative z-10 w-full">
            <Hero />
            
            <div className="relative z-[2] bg-black/30 backdrop-blur-2xl rounded-t-[3rem] md:rounded-t-[4rem] border-t border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
              <Work />
              <Process />
              <BentoGrid />
              <Pricing />
              <Contact />
            </div>
            
            <div className="relative z-[3] bg-black/60 backdrop-blur-3xl border-t border-white/10">
              <Footer />
            </div>
          </main>
        </motion.div>
      )}
    </div>
  );
}

export default App;
