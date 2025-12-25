import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';

const PreLoader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onLoadingComplete(), 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Camera Shutter Animation */}
        <motion.div
          className="relative mx-auto mb-8 w-32 h-32 flex items-center justify-center"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Shutter Blades */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-full"
              style={{
                transform: `rotate(${i * 45}deg)`,
                transformOrigin: 'center'
              }}
              initial={{ scaleY: 0 }}
              animate={{ 
                scaleY: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.1,
                ease: 'easeInOut'
              }}
            >
              <div 
                className="w-0.5 h-16 mx-auto"
                style={{ 
                  background: 'linear-gradient(to bottom, transparent, #d4af37, transparent)'
                }}
              />
            </motion.div>
          ))}

          {/* Camera Icon */}
          <motion.div
            className="absolute"
            animate={{ 
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          >
            <Camera size={48} color="#d4af37" strokeWidth={1.5} />
          </motion.div>
        </motion.div>

        {/* Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <h1 
            className="text-4xl md:text-5xl font-bold text-white mb-2"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Yatinder Shikha
          </h1>
          <p 
            className="text-sm tracking-[0.3em] text-gray-400 uppercase"
            style={{ fontFamily: 'var(--font-body)' }}
          >
            Photography
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          className="mt-12 w-64 h-1 bg-gray-800 rounded-full overflow-hidden mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-gray-400 via-gold to-gray-400"
            style={{ 
              width: `${progress}%`,
              background: 'linear-gradient(90deg, #6b7280, #d4af37, #6b7280)'
            }}
            transition={{ duration: 0.3 }}
          />
        </motion.div>

        {/* Loading Text */}
        <motion.p
          className="mt-4 text-sm text-gray-500"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          {progress < 100 ? 'Loading...' : 'Ready'}
        </motion.p>
      </div>
    </motion.div>
  );
};

export default PreLoader;