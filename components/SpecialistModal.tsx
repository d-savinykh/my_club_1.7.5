import React, { useEffect, useRef } from 'react';
import type { Specialist } from '../types';
import { motion } from 'framer-motion';

interface SpecialistModalProps {
    specialist: Specialist;
    onClose: () => void;
}

export const SpecialistModal: React.FC<SpecialistModalProps> = ({ specialist, onClose }) => {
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
        >
            <motion.div
                initial={{ scale: 0.9, y: 20, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 20, opacity: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[var(--card-bg-color)] rounded-2xl shadow-2xl w-full max-w-sm max-h-[90vh] flex flex-col"
                role="dialog"
                aria-modal="true"
                aria-labelledby="specialist-name"
                ref={modalRef}
                tabIndex={-1}
            >
                <div className="p-6 text-center">
                    <img src={specialist.imageUrl} alt={specialist.name} className="w-28 h-28 rounded-full object-cover border-4 border-white dark:border-[var(--card-bg-color)] mx-auto -mt-16" />
                    <h3 id="specialist-name" className="mt-4 text-2xl font-bold text-[var(--text-color-primary)]">{specialist.name}</h3>
                    <p className="text-indigo-600 font-semibold">{specialist.title}</p>
                    <p className="mt-4 text-[var(--text-color-secondary)] italic text-sm">«{specialist.quote}»</p>
                    <div className="mt-4 pt-4 border-t border-[var(--border-color)] text-left">
                        <p className="text-[var(--text-color-secondary)] leading-relaxed text-sm whitespace-pre-wrap">{specialist.bio}</p>
                    </div>
                </div>
                
                <div className="flex-grow"></div>
                
                <div className="p-6 pt-2">
                    <button 
                        onClick={onClose} 
                        className="w-full bg-[var(--bg-color)] text-[var(--text-color-primary)] font-bold py-3 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                        Закрыть
                    </button>
                </div>

            </motion.div>
        </motion.div>
    );
};