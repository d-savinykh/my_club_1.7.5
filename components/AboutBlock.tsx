import React from 'react';
import type { Specialist, AboutBlockProps } from '../types';
import { motion } from 'framer-motion';

const SpecialistCard: React.FC<{ specialist: Specialist, onSelect: () => void }> = ({ specialist, onSelect }) => {
    return (
        <motion.div 
            onClick={onSelect}
            className="bg-[var(--card-bg-color)] rounded-2xl text-center p-6 cursor-pointer border border-[var(--border-color)] h-full flex flex-col items-center justify-between overflow-hidden"
            whileHover={{ y: -5,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
            }}
            transition={{ type: 'spring', stiffness: 300 }}
        >
          <div>
            <div className="w-28 h-28 rounded-full relative flex-shrink-0 mx-auto">
               <img 
                    src={specialist.imageUrl} 
                    alt={specialist.name} 
                    className="w-full h-full rounded-full object-cover border-4 border-white dark:border-gray-700"
                />
            </div>
            <h4 className="mt-4 font-extrabold text-lg text-[var(--text-color-primary)]">{specialist.name}</h4>
            <p className="mt-1 text-sm text-indigo-500 font-semibold">{specialist.title}</p>
          </div>
          <p className="mt-4 text-sm text-[var(--text-color-secondary)] italic">
            «{specialist.quote}»
          </p>
        </motion.div>
    );
};

const SpecialistSkeleton: React.FC = () => (
    <div className="bg-[var(--card-bg-color)] rounded-2xl text-center p-6 border border-[var(--border-color)] h-full flex flex-col items-center justify-between overflow-hidden animate-pulse">
        <div>
            <div className="w-28 h-28 rounded-full bg-gray-200 dark:bg-gray-700 mx-auto"></div>
            <div className="mt-4 h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-md mx-auto"></div>
            <div className="mt-2 h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-md mx-auto"></div>
        </div>
        <div className="mt-4 h-8 w-full bg-gray-200 dark:bg-gray-700 rounded-md"></div>
    </div>
);


export const AboutBlock: React.FC<AboutBlockProps> = ({ specialists, onSpecialistSelect, isLoading }) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[...Array(2)].map((_, i) => <SpecialistSkeleton key={i} />)}
      </div>
    );
  }

  if (specialists.length === 0) {
    return <p className="text-center text-sm text-[var(--text-color-secondary)] py-4">Информация о тренерах скоро появится.</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {specialists.map((specialist) => (
            <div
                key={specialist.id}
                className="h-full"
            >
                <SpecialistCard 
                    specialist={specialist} 
                    onSelect={() => onSpecialistSelect(specialist)}
                />
            </div>
        )
      )}
    </div>
  );
};