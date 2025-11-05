import React from 'react';
import { motion } from 'framer-motion';

interface BookingBlockProps {
    onSelfBookClick: () => void;
    onAiAssistantClick: () => void;
    onRequestCallbackClick: () => void;
}

const CalendarIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={`h-8 w-8 text-white/90 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
  </svg>
);

const AiIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-gray-500 dark:text-gray-400 group-hover:text-indigo-500 transition-colors ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
);

const PhoneIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 text-gray-500 dark:text-gray-400 group-hover:text-indigo-500 transition-colors ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 6.75z" />
    </svg>
);


export const BookingBlock: React.FC<BookingBlockProps> = ({ onSelfBookClick, onAiAssistantClick, onRequestCallbackClick }) => {
  
  const handleMainButtonClick = () => {
    if (navigator.vibrate) {
        navigator.vibrate(50);
    }
    onSelfBookClick();
  };
  
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 gap-4">
        <motion.button
          whileHover={{ y: -4, scale: 1.02, boxShadow: '0 20px 25px -5px rgba(79, 70, 229, 0.2), 0 10px 10px -5px rgba(79, 70, 229, 0.1)' }}
          whileTap={{ scale: 0.98, y: -2 }}
          onClick={handleMainButtonClick}
          className="w-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl p-5 text-left cursor-pointer flex items-center gap-5 shadow-lg shadow-indigo-500/20"
        >
          <div className="bg-white/20 p-2 rounded-xl">
             <CalendarIcon />
          </div>
          <div>
            <h3 className="font-extrabold text-lg">Записаться на пробное</h3>
            <p className="text-white/80 text-sm">Выбрать направление и время</p>
          </div>
        </motion.button>
        
        {/* Secondary options */}
        <div className="grid grid-cols-2 gap-3">
            <motion.button
              whileHover={{ y: -3, scale: 1.03,
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
              }}
              whileTap={{ scale: 0.97 }}
              onClick={onAiAssistantClick}
              className="bg-[var(--card-bg-color)] rounded-xl p-4 text-left cursor-pointer h-full flex items-center gap-3 border border-[var(--border-color)] group"
            >
                <AiIcon/>
                <div>
                  <h3 className="font-semibold text-[var(--text-color-secondary)] text-sm group-hover:text-indigo-500 transition-colors">AI-ассистент</h3>
                </div>
            </motion.button>
            <motion.button
              whileHover={{ y: -3, scale: 1.03, 
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.05)'
               }}
              whileTap={{ scale: 0.97 }}
              onClick={onRequestCallbackClick}
              className="bg-[var(--card-bg-color)] rounded-xl p-4 text-left cursor-pointer h-full flex items-center gap-3 border border-[var(--border-color)] group"
            >
                <PhoneIcon/>
                <div>
                  <h3 className="font-semibold text-[var(--text-color-secondary)] text-sm group-hover:text-indigo-500 transition-colors">Оставить заявку</h3>
                </div>
            </motion.button>
        </div>
      </div>
    </section>
  );
};