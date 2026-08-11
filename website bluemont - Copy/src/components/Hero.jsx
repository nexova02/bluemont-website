import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Hero() {
  const containerRef = useRef(null);
  const title = "BLUEMONT.";

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Scale up the video as the user scrolls
  const videoWidth = useTransform(scrollYProgress, [0, 0.5], ["85vw", "100vw"]);
  const videoHeight = useTransform(scrollYProgress, [0, 0.5], ["45vh", "100vh"]);
  const videoRadius = useTransform(scrollYProgress, [0, 0.5], ["3rem", "0rem"]);
  const videoBottom = useTransform(scrollYProgress, [0, 0.5], ["2rem", "0rem"]);
  
  // Parallax the text up and out
  const textY = useTransform(scrollYProgress, [0, 0.4], ["0vh", "-30vh"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <section ref={containerRef} id="home" className="relative h-[200vh] w-full bg-transparent">
      
      <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-start overflow-hidden pt-32">
        
        <motion.div 
          style={{ y: textY, opacity: textOpacity }}
          className="w-full flex justify-center items-center mt-10 relative z-20"
        >
          {title.split('').map((char, i) => (
            <motion.span
              key={i}
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 1.0 + (i * 0.05) }}
              className="font-heading font-black text-[14vw] leading-[0.8] tracking-tighter text-white"
            >
              {char}
            </motion.span>
          ))}
        </motion.div>

        <motion.div 
          style={{ 
            width: videoWidth, 
            height: videoHeight, 
            borderRadius: videoRadius,
            bottom: videoBottom
          }}
          className="absolute left-1/2 -translate-x-1/2 z-10 overflow-hidden flex items-center justify-center bg-black shadow-[0_0_50px_rgba(56,134,225,0.15)] origin-bottom"
        >
          <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none"></div>
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-10 pointer-events-none"></div>
          
          <video 
            src="/hero-video.mp4"
            autoPlay 
            muted 
            loop 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover z-0"
          ></video>
        </motion.div>
        
      </div>
    </section>
  );
}
