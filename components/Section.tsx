import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
    title: string;
    children: React.ReactNode;
    id?: string;
    headerAccessory?: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ title, children, id, headerAccessory }) => (
    <motion.section 
        id={id} 
        className="bg-[var(--card-bg-color)] border border-[var(--border-color)] rounded-2xl p-4 md:p-6"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
    >
        <div className="flex justify-between items-center mb-2">
            <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--text-color-primary)]">{title}</h2>
            {headerAccessory && <div className="flex-shrink-0 ml-4">{headerAccessory}</div>}
        </div>
        {children}
    </motion.section>
);