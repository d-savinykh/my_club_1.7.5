import React from 'react';
import { motion } from 'framer-motion';

interface AiNudgeProps {
    onOpenChat: () => void;
    onClose: () => void;
    isInverted: boolean;
}

export const AiNudge: React.FC<AiNudgeProps> = ({ onOpenChat, onClose, isInverted }) => {
    const containerClasses = isInverted
        ? 'bg-white/60 border border-black/10'
        : 'bg-black/20 border border-white/20';

    const primaryTextClasses = isInverted ? 'text-gray-900' : 'text-white';
    const secondaryTextClasses = isInverted ? 'text-gray-600' : 'text-white/80';
    
    const closeButtonClasses = isInverted
        ? 'bg-gray-200 text-gray-600 hover:bg-gray-300 border-black/10'
        : 'bg-black/30 text-white hover:bg-black/50 border-white/20';

    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="fixed bottom-28 left-4 right-4 z-40"
            aria-live="polite"
        >
            <div className="w-full max-w-lg md:max-w-md mx-auto relative">
                <div className={`backdrop-blur-lg rounded-2xl shadow-2xl p-4 transition-colors duration-300 ${containerClasses}`}>
                    <div className="flex items-center justify-between gap-4">
                        <div className="flex-grow">
                            <h4 className={`font-bold text-sm transition-colors duration-300 ${primaryTextClasses}`}>Нужна помощь с выбором?</h4>
                            <p className={`text-xs mt-0.5 transition-colors duration-300 ${secondaryTextClasses}`}>AI-ассистент подберет группу.</p>
                        </div>
                        <button
                            onClick={onOpenChat}
                            className="bg-indigo-600 text-white font-semibold text-sm px-4 py-2 rounded-xl hover:bg-indigo-700 transition-colors flex-shrink-0 shadow-lg shadow-indigo-500/30"
                        >
                            Спросить AI
                        </button>
                    </div>
                </div>
                <motion.button 
                    onClick={onClose} 
                    className={`absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center transition-colors duration-300 shadow-md border ${closeButtonClasses}`} 
                    aria-label="Закрыть подсказку"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
                </motion.button>
            </div>
        </motion.div>
    );
};