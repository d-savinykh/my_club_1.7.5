import React from 'react';
import { motion } from 'framer-motion';

interface HeroSectionProps {
    image: string;
    onScrollDownClick: () => void;
}

const ChevronDownIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
);

export const HeroSection: React.FC<HeroSectionProps> = ({ image, onScrollDownClick }) => {
    return (
        <div
            className="h-screen w-full sticky top-0 z-0 flex flex-col justify-end items-center overflow-hidden"
            aria-label="Обложка школы"
        >
            <motion.div 
                className="absolute inset-0 w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${image})` }}
                initial={{ scale: 1.15 }}
                animate={{ scale: 1 }}
                transition={{ duration: 15, ease: 'linear' }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
            
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 1, ease: 'easeOut' }}
                className="relative z-10 text-center text-white pb-52"
            >
                <motion.button
                    onClick={onScrollDownClick}
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="flex flex-col items-center"
                    aria-label="Прокрутить к расписанию"
                >
                    <span className="font-semibold text-sm mb-1 [text-shadow:_0_1px_4px_rgba(0,0,0,0.5)]">Листайте вниз</span>
                    <ChevronDownIcon />
                </motion.button>
            </motion.div>
        </div>
    );
};