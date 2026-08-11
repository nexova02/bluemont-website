import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu } from 'lucide-react';
import { useState } from 'react';
import Magnetic from './Magnetic';
import Logo from './Logo';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    
    if (latest > vh * 0.5 && latest < vh * 1.5) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    
    if (latest > 50) {
      setIsScrolled(true);
    } else {
      setIsScrolled(false);
    }
  });

  return (
    <motion.nav 
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "-100%", opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${isScrolled ? 'py-4' : 'py-8'}`}
    >
      <div className={`mx-auto flex items-center justify-between transition-colors duration-500 w-[95%] max-w-5xl rounded-full px-6 py-3 border ${isScrolled ? 'glass-nav border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.3)]' : 'bg-transparent border-transparent'}`}>
        <Magnetic>
          <a href="/" className="flex items-center z-50 p-2 cursor-none">
            <Logo className="h-5 md:h-6" />
            <span className="font-heading font-bold text-xl md:text-2xl tracking-tight hidden">bluemont.</span>
          </a>
        </Magnetic>

        <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 space-x-10">
          {['Home', 'Work', 'Process', 'Pricing', 'Contact'].map((item) => (
            <Magnetic key={item}>
              <a 
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors relative group overflow-hidden p-2 cursor-none block"
              >
                <span className="relative z-10">{item}</span>
                <motion.div 
                  className="absolute bottom-0 left-0 w-full h-px bg-bluemont-blue"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3, ease: "circOut" }}
                />
              </a>
            </Magnetic>
          ))}
        </div>
        
        <div className="hidden md:flex items-center space-x-6 z-50">
          <Magnetic>
            <a href="#contact" className="px-6 py-3 rounded-full bg-white text-black font-semibold text-sm hover:bg-gray-200 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] cursor-none block">
              Start Project
            </a>
          </Magnetic>
        </div>

        <button className="md:hidden text-white z-50">
          <Menu size={24} />
        </button>
      </div>
    </motion.nav>
  );
}
