

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface CollapsibleSectionProps {
    title: string;
    subtitle?: string;
    children: React.ReactNode;
    startOpen?: boolean;
    isOpen?: boolean;
    onToggle?: (isOpen: boolean) => void;
}

const ChevronIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-6 w-6 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        animate={{ rotate: isOpen ? 180 : 0 }}
        transition={{ duration: 0.3 }}
    >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </motion.svg>
);

export const CollapsibleSection: React.FC<CollapsibleSectionProps> = ({ title, subtitle, children, startOpen = false, isOpen: controlledIsOpen, onToggle }) => {
    const [internalIsOpen, setInternalIsOpen] = useState(startOpen);

    const isControlled = typeof controlledIsOpen === 'boolean';
    const isOpen = isControlled ? controlledIsOpen : internalIsOpen;

    const handleToggle = () => {
        if (onToggle) {
            onToggle(!isOpen);
        } else {
            setInternalIsOpen(!isOpen);
        }
    };


    return (
        <section>
            <button
                onClick={handleToggle}
                className="w-full flex justify-between items-center p-2 text-left"
                aria-expanded={isOpen}
            >
                <div>
                    <h2 className="text-2xl font-extrabold text-gray-800">{title}</h2>
                    {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
                </div>
                <ChevronIcon isOpen={isOpen} />
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="content"
                        initial="collapsed"
                        animate="open"
                        exit="collapsed"
                        variants={{
                            open: { opacity: 1, height: 'auto' },
                            collapsed: { opacity: 0, height: 0 },
                        }}
                        transition={{ type: 'spring', stiffness: 400, damping: 40 }}
                        className="overflow-hidden"
                    >
                       <div className="pt-2 pb-4">
                         {children}
                       </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};