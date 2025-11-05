import React from 'react';
import { motion, useScroll } from 'framer-motion';
// FIX: The constants file exports `defaultSchoolData`, not `schoolData`. Renaming the import to fix this.
import { defaultSchoolData as schoolData } from '../constants';

interface StickyHeaderProps {
    onBookNowClick: () => void;
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({ onBookNowClick }) => {
    const { scrollYProgress } = useScroll();
    
    return (
        <motion.header
            initial={{ y: '-100%' }}
            animate={{ y: '0%' }}
            exit={{ y: '-100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 left-0 right-0 h-16 bg-[var(--card-bg-color)]/80 backdrop-blur-lg shadow-sm z-30 flex flex-col items-center justify-center"
        >
            <div className="w-full max-w-lg md:max-w-4xl mx-auto flex items-center justify-between px-4 h-full">
                 <div className="flex items-center gap-3">
                    {/* FIX: The `SchoolData` type has a `logoUrl` property, not `logo`. */}
                    <img src={schoolData.logoUrl} alt="Логотип" className="w-10 h-10 rounded-lg"/>
                    <span className="font-bold text-[var(--text-color-primary)] text-sm hidden sm:block leading-tight">{schoolData.name}</span>
                 </div>
                 <motion.button
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onBookNowClick}
                    className="bg-indigo-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl shadow-lg shadow-indigo-500/20"
                 >
                     Записаться
                 </motion.button>
            </div>
             <motion.div 
                className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-500 origin-left"
                style={{ scaleX: scrollYProgress }}
            />
        </motion.header>
    );
};