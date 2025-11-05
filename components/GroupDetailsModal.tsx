import React, { useEffect, useRef, useState } from 'react';
import type { Group, Specialist } from '../types';
import { motion } from 'framer-motion';

interface GroupDetailsModalProps {
    group: Group;
    onClose: () => void;
    onBook: (group: Group) => void;
    onSpecialistSelect: (specialist: Specialist) => void;
    branchId: string;
}

const getInitials = (name: string) => {
    if (!name) return '';
    const parts = name.split(' ');
    if (parts.length > 1) {
        return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

const CoachCard: React.FC<{ specialist: Specialist & { role: string }; onSelect: () => void; }> = ({ specialist, onSelect }) => (
    <button onClick={onSelect} className="flex w-full items-center gap-3 bg-[var(--bg-color)] p-3 rounded-lg text-left hover:bg-gray-100 dark:hover:bg-gray-800/50 transition-colors">
        <img src={specialist.imageUrl} alt={specialist.name} className="w-12 h-12 rounded-full object-cover" />
        <div>
            <p className="font-bold text-[var(--text-color-primary)]">{specialist.name}</p>
            <p className="text-sm text-indigo-500 font-semibold">{specialist.role}</p>
        </div>
    </button>
);

const CoachSkeleton: React.FC = () => (
    <div className="flex w-full items-center gap-3 bg-[var(--bg-color)] p-3 rounded-lg animate-pulse">
        <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700/50"></div>
        <div>
            <div className="h-4 w-28 bg-gray-200 dark:bg-gray-700/50 rounded-md"></div>
            <div className="h-3 w-20 bg-gray-200 dark:bg-gray-700/50 rounded-md mt-2"></div>
        </div>
    </div>
);


export const GroupDetailsModal: React.FC<GroupDetailsModalProps> = ({ group, onClose, onBook, onSpecialistSelect, branchId }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const [coaches, setCoaches] = useState<(Specialist & { role: string })[]>([]);
    const [isLoadingCoaches, setIsLoadingCoaches] = useState(true);

    useEffect(() => {
        const fetchCoaches = async () => {
            if (!branchId || !group.id) return;
            setIsLoadingCoaches(true);
            try {
                const response = await fetch('https://n8n.detiai.space/webhook/card_coach', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ branchId: parseInt(branchId, 10), groupId: group.id }),
                });
                if (!response.ok) throw new Error('Failed to fetch coaches');

                const responseData = await response.json();
                const specialistsData: any[] = responseData.data || [];

                const groupCoaches = specialistsData.map(s => {
                    const defaultImageUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(getInitials(s.name))}&background=4f46e5&color=fff&size=128&bold=true`;
                    
                    return {
                        id: s.id,
                        name: s.name,
                        title: s.role || s.title || 'Тренер', 
                        role: s.role || 'Тренер', 
                        quote: s.quote || '',
                        bio: s.bio || '',
                        imageUrl: s.imageurl || defaultImageUrl,
                        videoUrl: s.videourl || '',
                    };
                });
                
                setCoaches(groupCoaches);
            } catch (error) {
                console.error("Failed to fetch group coaches:", error);
                setCoaches([]);
            } finally {
                setIsLoadingCoaches(false);
            }
        };

        fetchCoaches();
    }, [branchId, group.id]);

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
                aria-labelledby="group-details-title"
                ref={modalRef}
                tabIndex={-1}
            >
                {/* Header */}
                <div className="p-5 border-b border-[var(--border-color)] flex justify-between items-center flex-shrink-0">
                    <h3 id="group-details-title" className="text-xl font-bold text-[var(--text-color-primary)]">{group.name}</h3>
                    <button onClick={onClose} className="p-1 rounded-full hover:bg-[var(--bg-color)]" aria-label="Закрыть">
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Body */}
                <div className="p-5 overflow-y-auto space-y-4">
                    {group.description && (
                        <p className="text-[var(--text-color-secondary)] text-sm leading-relaxed">{group.description}</p>
                    )}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div className="bg-[var(--bg-color)] p-3 rounded-lg">
                            <p className="font-semibold text-[var(--text-color-secondary)]">Возраст</p>
                            <p className="font-bold text-[var(--text-color-primary)] mt-1">{group.age}</p>
                        </div>
                        <div className="bg-[var(--bg-color)] p-3 rounded-lg">
                            <p className="font-semibold text-[var(--text-color-secondary)]">Длительность</p>
                            <p className="font-bold text-[var(--text-color-primary)] mt-1">{group.durationMinutes} мин.</p>
                        </div>
                    </div>
                    {group.schedule && (
                        <div className="bg-[var(--bg-color)] p-3 rounded-lg">
                            <p className="font-semibold text-sm text-[var(--text-color-secondary)]">Расписание</p>
                            <p className="font-bold text-[var(--text-color-primary)] mt-1">{Object.entries(group.schedule).map(([day, time]) => `${day} ${time}`).join(' | ')}</p>
                        </div>
                    )}
                    
                    <div>
                        <h4 className="font-bold text-[var(--text-color-primary)] mb-2">Тренеры группы</h4>
                        <div className="space-y-2">
                            {isLoadingCoaches ? (
                                <>
                                    <CoachSkeleton />
                                    <CoachSkeleton />
                                </>
                            ) : coaches.length > 0 ? (
                                coaches.map(coach => <CoachCard key={coach.id} specialist={coach} onSelect={() => onSpecialistSelect(coach)} />)
                            ) : (
                                <p className="text-sm text-center text-[var(--text-color-secondary)] py-2">Информация о тренерах не найдена.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-5 border-t border-[var(--border-color)] flex-shrink-0 bg-[var(--card-bg-color)]">
                     <button 
                        onClick={() => onBook(group)} 
                        className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/30"
                    >
                        Записаться
                    </button>
                </div>

            </motion.div>
        </motion.div>
    );
};