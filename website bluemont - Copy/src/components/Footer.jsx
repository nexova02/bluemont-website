import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Footer() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const textY = useTransform(scrollYProgress, [0, 1], [200, 0]);

  return (
    <footer ref={containerRef} className="relative py-20 px-4 sm:px-8 bg-transparent overflow-hidden border-t border-white/10 min-h-[70vh] flex flex-col justify-between">
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10 mb-20">
        <div>
          <span className="font-sans font-semibold tracking-widest text-sm text-bluemont-lightblue mb-4 block">(004) Contact Us</span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold uppercase tracking-tight mb-8">Let's build<br/>something iconic.</h2>
          <a href="mailto:hello@bluemont.com" className="text-2xl font-light border-b border-white pb-1 hover:text-bluemont-blue hover:border-bluemont-blue transition-colors">hello@bluemont.com</a>
        </div>
        
        <div className="flex flex-col md:items-end justify-between">
          <div className="flex space-x-8 mb-12 md:mb-0">
            {['Twitter', 'LinkedIn', 'Instagram'].map((link) => (
              <a key={link} href="#" className="font-sans font-semibold tracking-widest text-sm uppercase text-gray-400 hover:text-white transition-colors" data-cursor="LINK">
                {link}
              </a>
            ))}
          </div>
          <div className="font-sans font-semibold tracking-widest text-xs text-gray-500 uppercase">
            © {new Date().getFullYear()} Bluemont. All rights reserved.
          </div>
        </div>
      </div>

      <div className="w-full overflow-hidden mt-auto pt-10 border-t border-white/5">
        <motion.div style={{ y: textY }} className="w-full flex justify-center items-end relative top-4">
          <span className="font-heading font-black text-[18vw] leading-[0.7] tracking-tighter text-white opacity-90 whitespace-nowrap select-none">
            BLUEMONT.
          </span>
        </motion.div>
      </div>
    </footer>
  );
}
