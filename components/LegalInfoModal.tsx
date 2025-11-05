import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import type { SchoolData } from '../types';

interface LegalInfoModalProps {
    contacts: SchoolData['contacts'];
    onClose: () => void;
}

const InfoRow: React.FC<{ label: string; value?: string }> = ({ label, value }) => {
    if (!value) return null;
    return (
        <div className="py-2">
            <p className="text-xs text-[var(--text-color-secondary)]">{label}</p>
            <p className="font-semibold text-[var(--text-color-primary)]">{value}</p>
        </div>
    );
};

export const LegalInfoModal: React.FC<LegalInfoModalProps> = ({ contacts, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        modalRef.current?.focus();
        
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [onClose]);

    const emailMatch = contacts.dpoEmail?.match(/[\w.-]+@[\w.-]+\.\w+/);
    const cleanedEmail = emailMatch ? emailMatch[0] : contacts.dpoEmail;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >
            <motion.div
                ref={modalRef}
                tabIndex={-1}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.2, ease: 'easeInOut' }}
                onClick={(e) => e.stopPropagation()}
                className="bg-[var(--card-bg-color)] rounded-2xl shadow-2xl w-full max-w-sm max-h-[90vh] flex flex-col"
                role="dialog"
                aria-modal="true"
                aria-labelledby="legal-info-title"
            >
                <div className="p-6">
                    <h2 id="legal-info-title" className="text-xl font-bold text-[var(--text-color-primary)]">Юридическая информация</h2>
                </div>
                <div className="px-6 pb-6 text-sm overflow-y-auto divide-y divide-[var(--border-color)]">
                    <InfoRow label="Наименование" value={contacts.brandName} />
                    <InfoRow label="Юридическое лицо" value={contacts.legalName} />
                    <InfoRow label="ИНН" value={contacts.inn} />
                    <InfoRow label="ОГРНИП" value={contacts.ogrn} />
                    <InfoRow label="Юридический адрес" value={contacts.addressText} />
                    <InfoRow label="Email DPO" value={cleanedEmail} />
                </div>
                <div className="p-6 border-t border-[var(--border-color)] mt-auto">
                    <button
                        onClick={onClose}
                        className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 transition-colors"
                    >
                        Понятно
                    </button>
                </div>
            </motion.div>
        </motion.div>
    );
};
