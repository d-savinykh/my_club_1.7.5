
import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { SchoolData } from '../types';

interface HowToFindModalProps {
    schoolData: Partial<SchoolData>;
    onClose: () => void;
}

const LocationIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>;

export const HowToFindModal: React.FC<HowToFindModalProps> = ({ schoolData, onClose }) => {
    const lastFocusedElement = useRef<HTMLElement | null>(null);
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        lastFocusedElement.current = document.activeElement as HTMLElement;
        modalRef.current?.focus();
        return () => {
            lastFocusedElement.current?.focus();
        };
    }, []);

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
                className="bg-[var(--card-bg-color)] rounded-2xl shadow-2xl w-full max-w-sm max-h-[90vh] flex flex-col p-6 text-center"
            >
                 <div className="flex items-center justify-center mb-4">
                    <div className="p-3 bg-indigo-100 text-indigo-600 rounded-full">
                        <LocationIcon />
                    </div>
                 </div>
                <h2 className="text-xl font-bold text-[var(--text-color-primary)]">Как нас найти</h2>
                <div className="mt-4 text-sm text-[var(--text-color-secondary)]">
                    <p className="whitespace-pre-wrap leading-relaxed">{schoolData.howToFind || "Информация о том, как нас найти, скоро появится."}</p>
                </div>
                <button
                    onClick={onClose}
                    className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
                >
                    Понятно
                </button>
            </motion.div>
        </motion.div>
    );
};
