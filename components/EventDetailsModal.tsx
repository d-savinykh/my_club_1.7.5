import React, { useEffect, useRef } from 'react';
import type { Event } from '../types';
import { motion } from 'framer-motion';

interface EventDetailsModalProps {
    event: Event;
    onClose: () => void;
    onBook: (eventTitle: string) => void;
}

const CalendarIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

export const EventDetailsModal: React.FC<EventDetailsModalProps> = ({ event, onClose, onBook }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        modalRef.current?.focus();
        
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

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
                className="bg-[var(--card-bg-color)] rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col"
                role="dialog"
                aria-modal="true"
                aria-labelledby="event-details-title"
                ref={modalRef}
                tabIndex={-1}
            >
                {/* Header Image */}
                <div className="w-full h-48 rounded-t-2xl overflow-hidden flex-shrink-0">
                    <img src={event.imageUrl} alt={event.title} className="w-full h-full object-cover" />
                </div>
                
                {/* Body */}
                <div className="p-6 overflow-y-auto space-y-3">
                    <div className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1 rounded-full text-xs font-semibold">
                        <CalendarIcon className="w-4 h-4" />
                        <span>{event.dateDescription}</span>
                    </div>
                    <h3 id="event-details-title" className="text-2xl font-bold text-[var(--text-color-primary)] !mt-2">{event.title}</h3>
                    <p className="text-[var(--text-color-secondary)] text-sm leading-relaxed whitespace-pre-wrap">{event.description}</p>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-[var(--border-color)] flex-shrink-0 bg-[var(--card-bg-color)] mt-auto">
                     <button 
                        onClick={() => onBook(event.title)} 
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/30"
                    >
                        Оставить заявку
                    </button>
                </div>

            </motion.div>
        </motion.div>
    );
};