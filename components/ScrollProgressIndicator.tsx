

import React from 'react';
import { motion } from 'framer-motion';

interface Section {
    id: string;
    title: string;
}

interface ScrollProgressIndicatorProps {
    sections: Section[];
    activeSectionId: string | null;
    onSectionClick: (id: string) => void;
}

const icons: { [key: string]: React.FC<{className?: string}> } = {
    'Тренеры': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.653-.084-1.28-.24-1.88M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.653.084-1.28.24-1.88M12 12A3 3 0 1012 6a3 3 0 000 6z" /></svg>,
    'Мероприятия': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><g strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></g></svg>,
    'Цены': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
    'Акции': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>,
    'Отзывы': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>,
    'Вопросы': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    'Контакты': ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
}


export const ScrollProgressIndicator: React.FC<ScrollProgressIndicatorProps> = ({ sections, activeSectionId, onSectionClick }) => {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="fixed top-20 inset-x-0 z-20 flex justify-start sm:justify-center pointer-events-none px-4"
            aria-label="Навигация по странице"
        >
             <div className="overflow-x-auto no-scrollbar pointer-events-auto max-w-full p-2">
                <ul className="flex flex-row items-center gap-1 bg-[var(--card-bg-color)]/60 backdrop-blur-lg p-1.5 rounded-full border border-[var(--border-color)] shadow-md">
                    {sections.map(section => {
                        const isActive = section.id === activeSectionId;
                        const Icon = icons[section.title];
                        return (
                            <li 
                                key={section.id} 
                                className="relative"
                            >
                                <button
                                    onClick={() => onSectionClick(section.id)}
                                    className={`h-9 w-9 sm:h-8 sm:w-auto sm:px-3 rounded-full flex items-center justify-center gap-1.5 transition-colors relative z-10 group ${isActive ? '' : 'hover:bg-black/10 dark:hover:bg-white/10'}`}
                                    aria-label={`Перейти к разделу ${section.title}`}
                                    aria-current={isActive ? "true" : "false"}
                                >
                                    {Icon && <Icon className={`h-4 w-4 transition-colors shrink-0 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-300'}`} />}
                                    <span className={`text-xs font-semibold whitespace-nowrap transition-colors hidden sm:inline ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-300'}`}>{section.title}</span>
                                </button>
                                {isActive && (
                                    <motion.div
                                        layoutId="active-section-pill"
                                        className="absolute inset-0 bg-white dark:bg-slate-800 rounded-full z-0 shadow-md"
                                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                    />
                                )}
                            </li>
                        )
                    })}
                </ul>
            </div>
        </motion.nav>
    );
};