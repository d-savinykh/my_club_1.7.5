import React from 'react';
import { motion } from 'framer-motion';

export const SplashPlatform: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 flex flex-col items-center justify-center bg-white z-50 p-4"
    >
      <div className="text-center">
        <h1 className="text-5xl font-bold text-gray-800 tracking-tight">мойкружок.рф</h1>
        <p className="mt-2 text-gray-500">персональный подбор детских кружков и секций</p>
        <p className="mt-1 text-indigo-600 font-semibold">онлайн запись за 1 минуту</p>
      </div>
      <div className="absolute bottom-8 flex items-center space-x-2 text-sm text-gray-400">
        <span>разработано</span>
        <img 
            src="https://static.tildacdn.com/tild3937-3936-4436-a333-306164333835/logo_22_test_1.svg" 
            alt="Логотип DETI AI" 
            className="h-3"
        />
      </div>
    </motion.div>
  );
};