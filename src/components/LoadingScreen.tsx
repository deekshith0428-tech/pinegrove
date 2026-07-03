import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        opacity: 0,
        y: -100,
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-forest-dark text-white"
    >
      <div className="relative flex flex-col items-center max-w-md px-6 text-center">
        {/* Crest Logo Animation */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 relative flex items-center justify-center w-28 h-28 rounded-full border-2 border-gold bg-forest-dark/50 shadow-gold-glow"
        >
          {/* Decorative spinning outer gold border */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-6px] rounded-full border border-dashed border-gold/40"
          />
          <span className="font-serif text-3xl font-bold text-gold tracking-wider">PJC</span>
        </motion.div>

        {/* Brand Text */}
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="font-serif text-3xl md:text-4xl font-bold tracking-wide text-white mb-2"
        >
          PINEGROVE
        </motion.h1>
        
        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 0.7 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs uppercase tracking-[0.25em] text-gold font-medium mb-12"
        >
          Junior College · Hyderabad
        </motion.p>

        {/* Loading Progress Bar */}
        <div className="w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mb-4">
          <motion.div
            className="h-full bg-gold shadow-[0_0_8px_#d4af37]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <motion.span 
          className="text-xs font-mono text-white/40 tracking-wider"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {progress}% SECURE CONNECTION
        </motion.span>
      </div>
    </motion.div>
  );
};
export default LoadingScreen;
