import React from 'react';
import { motion } from 'framer-motion';

interface ExitIntentModalProps {
    onClose: () => void;
    onAction: () => void;
}

export const ExitIntentModal: React.FC<ExitIntentModalProps> = ({ onClose, onAction }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[var(--card-bg-color)] rounded-2xl shadow-2xl w-full max-w-sm p-8 text-center"
                role="dialog"
                aria-modal="true"
            >
                <div className="text-4xl">🤔</div>
                <h2 className="text-2xl font-bold mt-4 text-[var(--text-color-primary)]">Уже уходите?</h2>
                <p className="text-[var(--text-color-secondary)] mt-2 text-sm">
                    Остались вопросы? Давайте мы перезвоним и поможем подобрать идеальную группу для вашего ребенка!
                </p>
                <div className="mt-6 space-y-2">
                    <button
                        onClick={onAction}
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                        Да, перезвоните мне
                    </button>
                    <button
                        onClick={onClose}
                        className="w-full text-[var(--text-color-secondary)] font-semibold py-2 rounded-lg hover:bg-[var(--bg-color)] transition-colors"
                    >
                        Нет, спасибо
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};