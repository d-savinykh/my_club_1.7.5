import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface AllStoriesViewedModalProps {
    onClose: () => void;
    onBook: () => void;
}

export const AllStoriesViewedModal: React.FC<AllStoriesViewedModalProps> = ({ onClose, onBook }) => {
    const lastFocusedElement = useRef<HTMLElement | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        lastFocusedElement.current = document.activeElement as HTMLElement;
        modalRef.current?.focus();
        return () => {
            lastFocusedElement.current?.focus();
        };
    }, []);

    const handleBookClick = () => {
        onClose();
        onBook();
    }

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <motion.div
                ref={modalRef}
                tabIndex={-1}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[var(--card-bg-color)] rounded-2xl shadow-2xl w-full max-w-sm max-h-[90vh] flex flex-col p-8 text-center"
            >
                 <motion.div initial={{scale:0}} animate={{scale:1}} transition={{type: 'spring', stiffness: 200, damping: 10, delay: 0.1}} className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>
                </motion.div>

                <h2 className="text-2xl font-bold mt-4 text-[var(--text-color-primary)]">Теперь вы знаете всё!</h2>
                <p className="text-[var(--text-color-secondary)] mt-2 text-sm">
                    Вы посмотрели все истории и увидели жизнь нашей школы изнутри. 
                    Пора попробовать самим!
                </p>
                <div className="mt-6 space-y-2">
                    <button
                        onClick={handleBookClick}
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                        Записаться на пробное
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full text-[var(--text-color-secondary)] font-semibold py-2 rounded-lg hover:bg-[var(--bg-color)] transition-colors"
                    >
                        Закрыть
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};