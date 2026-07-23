import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovered, setIsHovered] = useState(false);
  
  // Coordinates for the pointer structure
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // High-performance spring configurations for organic trailing physics
  const auraSpringConfig = { damping: 30, stiffness: 220, mass: 0.6 };
  const pointSpringConfig = { damping: 20, stiffness: 450, mass: 0.1 };

  const auraX = useSpring(mouseX, auraSpringConfig);
  const auraY = useSpring(mouseY, auraSpringConfig);
  const pointX = useSpring(mouseX, pointSpringConfig);
  const pointY = useSpring(mouseY, pointSpringConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Offset by half the dimensions to lock the center of elements to the point of interaction
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') || 
        target.closest('.interactive-card') ||
        target.getAttribute('role') === 'button';

      setIsHovered(!!isInteractive);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      {/* Dynamic Fluid Outer Aura */}
      <motion.div
        className="fixed top-0 left-0 w-12 h-12 -ml-6 -mt-6 rounded-full pointer-events-none z-50 hidden md:block border"
        style={{
          x: auraX,
          y: auraY,
        }}
        animate={{
          scale: isHovered ? 1.5 : 1,
          backgroundColor: isHovered ? 'var(--color-bliss-clay)' : 'rgba(28, 26, 23, 0)',
          borderColor: isHovered ? 'var(--color-bliss-clay)' : 'rgba(28, 26, 23, 0.2)',
          mixBlendMode: isHovered ? 'difference' : 'normal'
        }}
        transition={{ 
          scale: { type: 'spring', stiffness: 300, damping: 25 },
          backgroundColor: { duration: 0.2 },
          borderColor: { duration: 0.2 }
        }}
      />

      {/* High-Velocity Micro Center Core Pin */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full pointer-events-none z-50 hidden md:block"
        style={{
          x: pointX,
          y: pointY,
        }}
        animate={{
          scale: isHovered ? 0 : 1,
          backgroundColor: 'var(--color-bliss-clay)'
        }}
        transition={{ duration: 0.15 }}
      />
    </>
  );
}