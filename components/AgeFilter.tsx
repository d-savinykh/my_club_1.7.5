import React, { useState, useEffect, useRef } from 'react';

interface AgeFilterProps {
    age: string;
    onAgeChange: (age: string) => void;
}

const FilterIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
    </svg>
);


const CloseIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);


export const AgeFilter: React.FC<AgeFilterProps> = ({ age, onAgeChange }) => {
    const [isEditing, setIsEditing] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const isFilterActive = age !== '';

    useEffect(() => {
        if (isEditing) {
            inputRef.current?.focus();
        }
    }, [isEditing]);

    if (isEditing) {
        return (
             <div className="relative">
                <input
                    ref={inputRef}
                    type="text"
                    placeholder="Возраст?"
                    value={age}
                    onChange={(e) => onAgeChange(e.target.value.replace(/\D/g, ''))}
                    onBlur={() => setIsEditing(false)}
                    className="w-28 bg-gray-100 dark:bg-gray-700 border border-transparent rounded-lg py-2 pl-3 pr-8 text-sm font-semibold text-[var(--text-color-primary)] placeholder:text-[var(--text-color-secondary)] focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                    aria-label="Возраст ребенка"
                    pattern="\d*"
                />
            </div>
        );
    }
    
    if (isFilterActive) {
        return (
            <div className="flex items-center gap-1 bg-green-100 dark:bg-green-900/50 rounded-lg pl-3 pr-1 py-1 text-sm font-semibold text-green-800 dark:text-green-200">
                <button onClick={() => setIsEditing(true)} className="flex-grow text-left">
                    Возраст: {age}
                </button>
                <button
                    onClick={() => onAgeChange('')}
                    className="p-1 rounded-full hover:bg-black/10 flex-shrink-0"
                    aria-label="Сбросить фильтр"
                >
                    <CloseIcon className="h-4 w-4" />
                </button>
            </div>
        )
    }

    return (
        <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg py-2 px-3 text-sm font-semibold text-gray-600 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
            <FilterIcon />
            <span>По возрасту</span>
        </button>
    )
};