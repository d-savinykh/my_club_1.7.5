// FIX: `useEffect` was used but not imported from 'react'. It has now been added to the import statement.
import React, { useState, useMemo, useEffect } from 'react';
import type { Direction, Specialist, Group } from '../types';
import { GroupStatus } from '../types';
import { AnimatePresence, motion } from 'framer-motion';
import { AgeFilter } from './AgeFilter';

interface ScheduleBlockProps {
    directions: Direction[];
    onSpecialistSelect: (specialist: Specialist) => void;
    onHowToFindClick: () => void;
    onGroupSelect: (group: Group) => void;
    onDetailsClick: (group: Group) => void;
    isLoading?: boolean;
}

const isAgeMatch = (groupAge: string, childAge: number): boolean => {
    if (!childAge) return true; // If no age is entered in filter, show all

    const numbers = groupAge.match(/\d+/g);
    if (!numbers || numbers.length === 0) {
        return false; // Group has no age specified, so it can't match a specific age filter
    }

    const numericAges = numbers.map(n => parseInt(n, 10));
    const min = Math.min(...numericAges);
    const max = Math.max(...numericAges);

    return childAge >= min && childAge <= max;
};


// --- Icons ---
const UsersIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-4.67c.12-.24.232-.49.335-.738M11.25 10.5a3.75 3.75 0 117.5 0 3.75 3.75 0 01-7.5 0z" /></svg>;
const ClockIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const TagIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9.568 3H5.25A2.25 2.25 0 003 5.25v4.318c0 .597.237 1.17.659 1.591l9.581 9.581c.699.699 1.78.872 2.607.33a18.095 18.095 0 005.223-5.223c.542-.827.369-1.908-.33-2.607L11.16 3.66A2.25 2.25 0 009.568 3z" /><path strokeLinecap="round" strokeLinejoin="round" d="M6 6h.008v.008H6V6z" /></svg>;

const StatusBadge: React.FC<{ status: GroupStatus }> = ({ status }) => {
    const statusStyles: { [key in GroupStatus]: string } = {
        [GroupStatus.OPEN]: 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300',
        [GroupStatus.PRE_REGISTRATION]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        [GroupStatus.FULL]: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    };
    return (
        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${statusStyles[status]} flex-shrink-0`}>
            {status}
        </span>
    );
};

interface GroupCardProps {
    group: Group;
    childAgeFilter: string;
    onGroupSelect: (group: Group) => void;
    onDetailsClick: (group: Group) => void;
}


const GroupCard: React.FC<GroupCardProps> = ({ group, childAgeFilter, onGroupSelect, onDetailsClick }) => {
    const isDimmedByAge = useMemo(() => {
        const age = parseInt(childAgeFilter, 10);
        return childAgeFilter && age > 0 ? !isAgeMatch(group.age, age) : false;
    }, [childAgeFilter, group.age]);

    const getActionText = () => {
        switch(group.status) {
            case GroupStatus.OPEN: return 'Выбрать';
            case GroupStatus.PRE_REGISTRATION: return 'Записаться';
            case GroupStatus.FULL: return 'В лист ожидания';
            default: return 'Подробнее';
        }
    }
    
    const scheduleText = useMemo(() => group.schedule ? Object.entries(group.schedule).map(([day, time]) => `${day} ${time}`).join(' | ') : 'Уточняется', [group.schedule]);

    return (
        <motion.div 
            layout
            onClick={() => !isDimmedByAge && onGroupSelect(group)}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            className={`bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)] overflow-hidden transition-all duration-300 relative ${
                 isDimmedByAge ? 'opacity-50 saturate-50' : 'shadow-sm hover:shadow-md cursor-pointer'
             }`}
        >
            <div className='p-4'>
                <div className="flex justify-between items-start gap-2">
                    <h4 className="text-lg font-extrabold text-[var(--text-color-primary)]">{group.name}</h4>
                    <StatusBadge status={group.status}/>
                </div>

                <div className="mt-3 pt-3 border-t border-[var(--border-color)] grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div className="flex items-center gap-1.5 text-[var(--text-color-secondary)]" title="Направление">
                        <TagIcon className="w-4 h-4 text-[var(--accent-color)] flex-shrink-0" />
                        <span className="font-medium text-[var(--text-color-primary)] truncate">{group.directionName}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[var(--text-color-secondary)]" title="Возраст">
                        <UsersIcon className="w-4 h-4 text-[var(--accent-color)] flex-shrink-0" />
                        <span className="font-medium text-[var(--text-color-primary)]">{group.age}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[var(--text-color-secondary)] col-span-2" title="Расписание и длительность">
                        <ClockIcon className="w-4 h-4 text-[var(--accent-color)] flex-shrink-0" />
                        <span className="font-medium text-[var(--text-color-primary)] truncate">{scheduleText}</span>
                        <span className="text-xs ml-auto pl-2 whitespace-nowrap">({group.durationMinutes} мин.)</span>
                    </div>
                </div>
            </div>
            
            {!isDimmedByAge && (
                <div className="border-t border-[var(--border-color)] p-3 bg-[var(--bg-color)]/50 flex justify-end items-center gap-2">
                     <motion.button 
                        onClick={(e) => { e.stopPropagation(); onDetailsClick(group); }}
                        whileHover={{ scale: 1.05 }} 
                        whileTap={{ scale: 0.98 }} 
                        className="text-[var(--text-color-secondary)] font-bold py-2 px-4 rounded-lg text-xs border-2 border-dashed border-gray-300 dark:border-gray-600 hover:bg-gray-100/50 dark:hover:bg-gray-800/50"
                    >
                        Подробнее
                    </motion.button>
                    <motion.button 
                        onClick={(e) => { e.stopPropagation(); onGroupSelect(group); }} 
                        whileHover={{ scale: 1.05 }} 
                        whileTap={{ scale: 0.98 }} 
                        className="bg-[var(--accent-bg-subtle)] text-[var(--accent-text-subtle)] font-bold py-2 px-4 rounded-lg text-sm"
                    >
                        {getActionText()}
                    </motion.button>
                </div>
            )}
        </motion.div>
    );
};


export const ScheduleBlock: React.FC<ScheduleBlockProps> = ({ directions, onGroupSelect, onDetailsClick, isLoading }) => {
    const [activeDirectionId, setActiveDirectionId] = useState<number | null>(null);
    const [childAgeFilter, setChildAgeFilter] = useState('');

    useEffect(() => {
        if (!isLoading && directions.length > 0 && activeDirectionId === null) {
            setActiveDirectionId(directions[0].id);
        }
    }, [isLoading, directions, activeDirectionId]);

    if (isLoading) {
        return (
            <section>
                <div className="animate-pulse">
                    <div className="h-5 w-28 bg-gray-200 dark:bg-gray-700 rounded-md mb-2"></div>
                    <div className="flex gap-2">
                        <div className="h-9 w-24 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                        <div className="h-9 w-32 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                        <div className="h-9 w-28 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                    </div>
                </div>
                <div className="mt-4 space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)] p-4 animate-pulse">
                            <div className="flex justify-between items-start">
                                <div className="h-6 w-1/3 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                                <div className="h-5 w-1/4 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
                            </div>
                            <div className="mt-3 pt-3 border-t border-[var(--border-color)] space-y-2">
                                <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                                <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-md"></div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        );
    }
    
    const activeDirection = useMemo(() => directions.find(d => d.id === activeDirectionId), [directions, activeDirectionId]);

    const filteredAndSortedGroups = useMemo(() => {
        if (!activeDirection) return [];
        const age = parseInt(childAgeFilter, 10);
        if (!age) {
            return activeDirection.groups;
        }
        return [...activeDirection.groups].sort((a, b) => {
            const aMatches = isAgeMatch(a.age, age);
            const bMatches = isAgeMatch(b.age, age);
            if (aMatches && !bMatches) return -1;
            if (!aMatches && bMatches) return 1;
            return 0;
        });
    }, [activeDirection, childAgeFilter]);


    return (
        <section>
            {directions.length > 0 && (
                <div className="mb-4">
                    <nav className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
                        {directions.map((direction) => (
                            <button
                                key={direction.id}
                                onClick={() => setActiveDirectionId(direction.id)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors flex-shrink-0 border ${
                                    activeDirectionId === direction.id
                                        ? 'bg-indigo-600 text-white border-transparent'
                                        : 'bg-[var(--card-bg-color)] text-[var(--text-color-secondary)] border-[var(--border-color)] hover:bg-gray-100 dark:hover:bg-gray-800'
                                }`}
                            >
                                {direction.name}
                            </button>
                        ))}
                    </nav>
                </div>
            )}
            
            <div className="flex justify-between items-center mb-2">
                 <h2 className="text-xl font-bold text-[var(--text-color-primary)]">Группы</h2>
                 <AgeFilter age={childAgeFilter} onAgeChange={setChildAgeFilter} />
            </div>

            <div className="mt-4">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeDirection?.id || 'empty'}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                    >
                        {activeDirection && (
                             <div className="space-y-4">
                                {filteredAndSortedGroups.map(group => (
                                    <GroupCard
                                        key={group.id}
                                        group={group}
                                        childAgeFilter={childAgeFilter}
                                        onGroupSelect={onGroupSelect}
                                        onDetailsClick={onDetailsClick}
                                    />
                                ))}
                            </div>
                        )}
                         {!activeDirection && directions.length > 0 && (
                            <p className="text-center text-[var(--text-color-secondary)] py-4">Выберите направление, чтобы посмотреть группы.</p>
                         )}
                         {directions.length === 0 && (
                             <div className="text-center text-[var(--text-color-secondary)] py-10 px-4 bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)]">
                                <p className="font-bold text-lg text-[var(--text-color-primary)]">Группы не найдены</p>
                                <p className="text-sm mt-1">К сожалению, в данный момент нет доступных групп для записи в этом филиале.</p>
                             </div>
                         )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};