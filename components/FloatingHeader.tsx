import React from 'react';
import { motion } from 'framer-motion';
import type { Story, SchoolData } from '../types';


const LocationIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${className}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>;


interface FloatingHeaderProps {
  stories: Story[];
  schoolData: SchoolData;
  onLogoClick: () => void;
  onGoToDetails: () => void;
  onHowToFindClick: () => void;
  isInverted: boolean;
  showAddress: boolean;
}

export const FloatingHeader: React.FC<FloatingHeaderProps> = ({ stories, schoolData, onLogoClick, onGoToDetails, onHowToFindClick, isInverted, showAddress }) => {
    return (
        <motion.div
            initial={{ y: -150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -150, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="fixed top-4 left-4 right-4 z-20 max-w-lg md:max-w-4xl mx-auto"
        >
            <div className={`w-full backdrop-blur-lg shadow-2xl rounded-3xl p-3 flex items-center justify-between gap-3 transition-colors duration-300 ${
                isInverted
                ? 'bg-white/60 border border-black/10'
                : 'bg-black/20 border border-white/20'
            }`}>
                {/* Left side: Logo + Name */}
                <div className="flex items-center gap-3 flex-shrink min-w-0">
                    <div
                        className="relative w-14 h-14 flex-shrink-0"
                        aria-label="Логотип школы"
                    >
                        <div className={`w-full h-full p-0.5 rounded-full transition-all duration-300 bg-gray-300 dark:bg-gray-600`}>
                          <div className={`p-0.5 rounded-full w-full h-full transition-colors duration-300 ${
                              isInverted ? 'bg-white' : 'bg-gray-800'
                          }`}>
                            <img 
                              src={schoolData.logoUrl} 
                              alt="Логотип школы" 
                              className="w-full h-full object-cover rounded-full"
                            />
                          </div>
                        </div>
                    </div>
                     <div className="text-left min-w-0">
                        <span className={`text-xs transition-colors duration-300 ${isInverted ? 'text-gray-600' : 'text-white/80'}`}>{schoolData.subtitle}</span>
                        <h1 className={`font-extrabold text-base leading-tight truncate transition-colors duration-300 ${isInverted ? 'text-gray-900' : 'text-white'}`}>{schoolData.name}</h1>
                    </div>
                </div>
                
                 {/* Right side: Address */}
                 {showAddress && (
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button 
                            onClick={onHowToFindClick} 
                            className={`flex items-center gap-2 text-left p-2.5 rounded-xl transition-colors group ${isInverted ? 'bg-black/5 hover:bg-black/10' : 'bg-white/10 hover:bg-white/20'}`}
                            aria-label={`Адрес: ${schoolData.address}, узнать как добраться`}
                        >
                            <LocationIcon className={`transition-colors duration-300 flex-shrink-0 ${isInverted ? 'text-gray-600 group-hover:text-black' : 'text-white/80 group-hover:text-white'}`} />
                            <div className="hidden sm:block min-w-0">
                                <p className={`text-xs font-semibold truncate transition-colors duration-300 ${isInverted ? 'text-gray-600 group-hover:text-black' : 'text-white/80 group-hover:text-white'}`}>{schoolData.address}</p>
                            </div>
                        </button>
                    </div>
                 )}
            </div>
        </motion.div>
    );
};