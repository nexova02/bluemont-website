import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [cursorState, setCursorState] = useState({ active: false, text: '' });

  useEffect(() => {
    const updateMousePosition = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const cursorText = target.closest('[data-cursor]')?.getAttribute('data-cursor');
      
      if (cursorText) {
        setCursorState({ active: true, text: cursorText });
      } else if (target.closest('a') || target.closest('button') || target.closest('.magnetic')) {
        setCursorState({ active: true, text: '' });
      } else {
        setCursorState({ active: false, text: '' });
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[9999] mix-blend-difference"
        animate={{
          x: mousePosition.x - 6,
          y: mousePosition.y - 6,
          scale: cursorState.active && !cursorState.text ? 0 : 1,
          opacity: cursorState.text ? 0 : 1
        }}
        transition={{ type: 'spring', stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] flex items-center justify-center overflow-hidden"
        animate={{
          x: mousePosition.x - (cursorState.text ? 40 : 20),
          y: mousePosition.y - (cursorState.text ? 40 : 20),
          width: cursorState.text ? 80 : 40,
          height: cursorState.text ? 80 : 40,
          borderRadius: '50%',
          scale: cursorState.active && !cursorState.text ? 1.5 : 1,
          backgroundColor: cursorState.text ? '#3886E1' : 'transparent',
          border: cursorState.text ? 'none' : '1px solid rgba(255,255,255,0.2)',
          mixBlendMode: cursorState.text ? 'normal' : 'difference'
        }}
        transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.8 }}
      >
        <AnimatePresence>
          {cursorState.text && (
            <motion.span 
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              className="text-white text-xs font-bold tracking-widest uppercase"
            >
              {cursorState.text}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
}
