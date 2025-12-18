
import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const [progress, setProgress] = useState(0);
  
  // Smooth out the progress value for visuals
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    return smoothProgress.on("change", (v) => {
      setProgress(Math.round(v * 100));
    });
  }, [smoothProgress]);

  // Using a larger viewbox for easier calculations and preventing clipping
  const size = 64;
  const strokeWidth = 3;
  const center = size / 2;
  const radius = (size - strokeWidth) / 2; // Subtract stroke width to prevent clipping
  const circumference = radius * 2 * Math.PI;

  return (
    <motion.div 
      className="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-50 pointer-events-none mix-blend-difference"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="relative w-16 h-16 flex items-center justify-center">
        {/* Background Track */}
        <svg 
            width={size} 
            height={size} 
            viewBox={`0 0 ${size} ${size}`} 
            className="transform -rotate-90 overflow-visible"
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            stroke="rgba(255,255,255,0.2)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Active Progress - PURE WHITE */}
          <motion.circle
            cx={center}
            cy={center}
            r={radius}
            stroke="#ffffff"
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset: useTransform(smoothProgress, value => circumference - value * circumference)
            }}
            strokeLinecap="round"
          />
        </svg>
        
        {/* Perfectly centered text */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="text-[10px] md:text-xs font-bold text-white font-mono leading-none">
                {progress}%
            </span>
        </div>
      </div>
    </motion.div>
  );
};

export default ScrollProgress;
