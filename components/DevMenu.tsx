import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface DevMenuProps {
    onSubmit: (idType: 'branchId' | 'cityId' | 'countryId' | 'orgId', idValue: string) => void;
}

export const DevMenu: React.FC<DevMenuProps> = ({ onSubmit }) => {
    const [idType, setIdType] = useState<'branchId' | 'cityId' | 'countryId' | 'orgId'>('branchId');
    const [idValue, setIdValue] = useState('208');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (idValue.trim()) {
            onSubmit(idType, idValue.trim());
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-sm"
            >
                <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Меню разработчика</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Выберите ID для загрузки данных.</p>
                <form onSubmit={handleSubmit} className="mt-4 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Тип ID</label>
                        <select
                            value={idType}
                            onChange={(e) => setIdType(e.target.value as any)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md"
                        >
                            <option value="branchId">branchId</option>
                            <option value="cityId">cityId</option>
                            <option value="countryId">countryId</option>
                            <option value="orgId">orgId</option>
                        </select>
                    </div>
                    <div>
                        <label htmlFor="idValue" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                            Значение ID
                        </label>
                        <input
                            type="text"
                            id="idValue"
                            value={idValue}
                            onChange={(e) => setIdValue(e.target.value)}
                            className="mt-1 block w-full shadow-sm sm:text-sm border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-md p-2"
                            placeholder="e.g., 208"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
                        disabled={!idValue.trim()}
                    >
                        Загрузить
                    </button>
                </form>
            </motion.div>
        </motion.div>
    );
};