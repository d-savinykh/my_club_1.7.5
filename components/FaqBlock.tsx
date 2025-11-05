
import React, { useState } from 'react';
import type { Faq } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface FaqBlockProps {
  faqs: Faq[];
  isLoading: boolean;
}

const ChevronIcon: React.FC<{ isOpen: boolean }> = ({ isOpen }) => (
    <motion.svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 text-gray-400 flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        animate={{ rotate: isOpen ? -180 : 0 }}
        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </motion.svg>
);


const FaqItem: React.FC<{ faq: Faq, isOpen: boolean, onToggle: () => void }> = ({ faq, isOpen, onToggle }) => {
    return (
        <div className="bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)] overflow-hidden">
            <button
                onClick={onToggle}
                className="w-full flex justify-between items-center text-left p-5"
                aria-expanded={isOpen}
            >
                <h3 className="font-bold text-[var(--text-color-primary)] text-base flex-1 pr-4">{faq.question}</h3>
                <ChevronIcon isOpen={isOpen} />
            </button>
            <AnimatePresence>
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
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                    >
                       <div className="px-5 pb-5 pt-1 text-sm text-[var(--text-color-secondary)] leading-relaxed border-t border-[var(--border-color)]">
                         {faq.answer}
                       </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FaqSkeleton: React.FC = () => (
    <div className="bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)] p-5 animate-pulse">
        <div className="h-6 w-5/6 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
    </div>
);

export const FaqBlock: React.FC<FaqBlockProps> = ({ faqs, isLoading }) => {
    const [openId, setOpenId] = useState<number | null>(null);

    const handleToggle = (id: number) => {
        setOpenId(openId === id ? null : id);
    };

    if (isLoading) {
      return (
        <div className="space-y-4">
          <FaqSkeleton />
          <FaqSkeleton />
          <FaqSkeleton />
        </div>
      );
    }
    
    if (faqs.length === 0) {
      return <p className="text-center text-sm text-[var(--text-color-secondary)] py-4">Список часто задаваемых вопросов пока пуст.</p>;
    }

    return (
        <div className="space-y-4">
            {faqs.map(faq => (
                <FaqItem 
                    key={faq.id} 
                    faq={faq}
                    isOpen={openId === faq.id}
                    onToggle={() => handleToggle(faq.id)}
                />
            ))}
        </div>
    );
};
