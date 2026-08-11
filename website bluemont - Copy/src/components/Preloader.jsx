import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [phase, setPhase] = useState('falling'); // falling -> sliding

  const letters = "bluemont.".split('');

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    
    const timer1 = setTimeout(() => {
      setPhase('sliding');
    }, 1200);

    const timer2 = setTimeout(() => {
      document.body.style.overflow = '';
      onComplete();
    }, 2200);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      document.body.style.overflow = '';
    };
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[99999] bg-[#000116] flex flex-col items-center justify-center overflow-hidden origin-top"
      initial={{ y: 0 }}
      animate={phase === 'sliding' ? { y: "-100%" } : { y: 0 }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex overflow-hidden">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            className="font-heading font-black text-4xl md:text-6xl text-white uppercase"
            initial={{ y: "-100vh" }}
            animate={{ y: 0 }}
            transition={{ 
              duration: 0.8, 
              ease: [0.34, 1.56, 0.64, 1], // Bouncy drop
              delay: i * 0.05 
            }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
