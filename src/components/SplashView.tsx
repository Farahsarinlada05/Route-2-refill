import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Droplet, Leaf } from 'lucide-react';

interface SplashViewProps {
  onComplete: () => void;
}

export const SplashView: React.FC<SplashViewProps> = ({ onComplete }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1800);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-white px-6 py-12 select-none">
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Animated App Icon: Water Bottle with Leaf */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="relative mb-6 flex items-center justify-center"
        >
          {/* Main Navy Icon Container */}
          <div className="w-28 h-28 rounded-3xl bg-[#2E3F6E] flex items-center justify-center shadow-xl shadow-[#2E3F6E]/20 relative overflow-hidden">
            <motion.div
              initial={{ y: 15 }}
              animate={{ y: 0 }}
              transition={{ repeat: Infinity, repeatType: 'reverse', duration: 1.5, ease: 'easeInOut' }}
              className="flex items-center justify-center text-white"
            >
              <Droplet className="w-14 h-14 fill-[#F4D35E] stroke-[#2E3F6E] stroke-2" />
            </motion.div>
            
            {/* Green Leaf Accent */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, duration: 0.4 }}
              className="absolute -top-1 -right-1 bg-emerald-500 rounded-full p-2 border-2 border-white shadow-md"
            >
              <Leaf className="w-5 h-5 text-white fill-white" />
            </motion.div>
          </div>
        </motion.div>

        {/* Brand Name & Tagline */}
        <motion.div
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-3xl font-bold text-[#2E3F6E] tracking-tight">
            Route2<span className="text-amber-500">Refill</span>
          </h1>
          <p className="mt-2 text-sm text-slate-500 font-medium">
            แอปนำทางจุดเติมน้ำ ลดพลาสติกแบบใช้ครั้งเดียว
          </p>
        </motion.div>
      </div>

      {/* Version Footer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="text-center"
      >
        <div className="w-8 h-1 bg-amber-300 rounded-full mx-auto mb-3 animate-pulse"></div>
        <p className="text-xs text-slate-400 font-mono">Version 1.0</p>
      </motion.div>
    </div>
  );
};
