import React from 'react';
import { motion } from 'framer-motion';
import type { SchoolData } from '../types';

interface SplashSchoolProps {
  schoolData: SchoolData;
}

export const SplashSchool: React.FC<SplashSchoolProps> = ({ schoolData }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="fixed inset-0 flex flex-col items-center justify-center z-40 p-8 overflow-hidden"
    >
        <motion.div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${schoolData.coverImageLowQualityUrl})` }}
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: [0.2, 0.6, 0.3, 1] }}
        />
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
        
        <motion.div 
            initial={{ scale: 0.5, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: 'spring', stiffness: 120, damping: 18 }}
            className="text-center relative z-10"
        >
            <img src={schoolData.logoUrl} alt="Логотип школы" className="w-28 h-28 rounded-full mx-auto border-4 border-white/50" />
            <h2 className="text-4xl font-extrabold text-white mt-6 [text-shadow:_0_2px_6px_rgba(0,0,0,0.6)]">{schoolData.name}</h2>
            <p className="mt-1 text-lg font-semibold text-white/90 [text-shadow:_0_2px_4px_rgba(0,0,0,0.5)]">{schoolData.subtitle}</p>
        </motion.div>
    </motion.div>
  );
};