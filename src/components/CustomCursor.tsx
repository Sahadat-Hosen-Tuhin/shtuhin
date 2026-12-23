import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface CustomCursorProps {
  isHovered: boolean;
}

export const CustomCursor = ({ isHovered }: CustomCursorProps) => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      setCursorPos({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (cursorPos.x < 0) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-50 flex items-center justify-center rounded-full border border-[#D4AF37]/40 backdrop-blur-[1px]"
      animate={{
        x: cursorPos.x - (isHovered ? 24 : 5),
        y: cursorPos.y - (isHovered ? 24 : 5),
        width: isHovered ? 48 : 10,
        height: isHovered ? 48 : 10,
        backgroundColor: isHovered
          ? 'rgba(212, 175, 55, 0.1)'
          : 'rgba(235, 215, 195, 0.95)',
      }}
      transition={{ type: 'spring', damping: 30, stiffness: 350, mass: 0.5 }}
    />
  );
};
