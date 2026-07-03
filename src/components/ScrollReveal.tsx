import React from 'react';
import { motion } from 'framer-motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'scale' | 'fade';
  delay?: number;
  duration?: number;
  className?: string;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.8,
  className = '',
}) => {
  const getVariants = () => {
    const hidden = { opacity: 0 };
    let visible = { opacity: 1, x: 0, y: 0, scale: 1 };

    switch (direction) {
      case 'up':
        return {
          hidden: { ...hidden, y: 50 },
          visible,
        };
      case 'down':
        return {
          hidden: { ...hidden, y: -50 },
          visible,
        };
      case 'left':
        return {
          hidden: { ...hidden, x: 50 },
          visible,
        };
      case 'right':
        return {
          hidden: { ...hidden, x: -50 },
          visible,
        };
      case 'scale':
        return {
          hidden: { ...hidden, scale: 0.9 },
          visible,
        };
      case 'fade':
      default:
        return {
          hidden,
          visible,
        };
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      variants={getVariants()}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // Cubic-bezier smooth easing
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
export default ScrollReveal;
