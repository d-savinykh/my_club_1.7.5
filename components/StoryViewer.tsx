
import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { Story } from '../types';
import { StoryCtaType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface StoryViewerProps {
    stories: Story[];
    initialStoryId: number;
    onClose: () => void;
    onStoryView: (storyId: number) => void;
    onTriggerSelfBook: () => void;
    onTriggerAiAssistant: () => void;
    onTriggerRequestCallback: () => void;
    onTriggerEventBooking: (eventTitle: string) => void;
}

const STORY_DURATION = 5000; // 5 seconds

const BoltIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const ChevronLeftIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
);

const ChevronRightIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
);


export const StoryViewer: React.FC<StoryViewerProps> = ({ stories, initialStoryId, onClose, onStoryView, onTriggerSelfBook, onTriggerAiAssistant, onTriggerRequestCallback, onTriggerEventBooking }) => {
    const initialIndex = useMemo(() => stories.findIndex(s => s.id === initialStoryId), [stories, initialStoryId]);
    const [page, setPage] = useState(initialIndex >= 0 ? initialIndex : 0);
    const [isPaused, setIsPaused] = useState(false);
    const [showBookingOptions, setShowBookingOptions] = useState(false);
    
    const lastFocusedElement = useRef<HTMLElement | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);


    useEffect(() => {
        lastFocusedElement.current = document.activeElement as HTMLElement;
        containerRef.current?.focus();
        return () => {
            lastFocusedElement.current?.focus();
        };
    }, []);

    useEffect(() => {
        const currentStory = stories[page];
        if (currentStory) {
          onStoryView(currentStory.id);
        }
      }, [page, stories, onStoryView]);

    useEffect(() => {
        setIsPaused(showBookingOptions);
    }, [showBookingOptions]);

    const story = stories[page];
    if (!story) {
        // Fallback or close if story is not found, to prevent crashes
        onClose();
        return null;
    }

    const goToPage = (newIndex: number) => {
        if (newIndex >= 0 && newIndex < stories.length) {
            setPage(newIndex);
        } else if (newIndex >= stories.length) {
            onClose(); // Close when all stories are viewed
        }
    };
    
    const handlePause = (e: React.PointerEvent) => {
      e.stopPropagation();
      setIsPaused(true);
    };

    const handleResume = (e: React.PointerEvent) => {
      e.stopPropagation();
      if (!showBookingOptions) {
        setIsPaused(false);
      }
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        goToPage(page - 1);
    }
    
    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        goToPage(page + 1);
    }

    const handleCtaClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!story.cta) return;

        switch (story.cta.type) {
            case StoryCtaType.BOOK_TRIAL:
                setShowBookingOptions(true);
                break;
            case StoryCtaType.BOOK_EVENT:
                if (story.cta.details?.eventTitle) {
                    onTriggerEventBooking(story.cta.details.eventTitle);
                }
                break;
            case StoryCtaType.AI_ASSISTANT:
                onTriggerAiAssistant();
                onClose();
                break;
            case StoryCtaType.REQUEST_CALLBACK:
                onTriggerRequestCallback();
                onClose();
                break;
            default:
                break;
        }
    };


    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="Просмотр историй"
            ref={containerRef}
            tabIndex={-1}
        >
            <div className="relative w-full max-w-lg flex justify-center items-center">
                 {/* Desktop Navigation Arrows */}
                <motion.button
                    onClick={handlePrev}
                    disabled={page === 0}
                    className="hidden md:flex bg-white/30 text-white rounded-full p-2 disabled:opacity-30 transition-opacity hover:bg-white/50 absolute left-0 z-20"
                    aria-label="Previous story"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                >
                    <ChevronLeftIcon />
                </motion.button>

                <div 
                  className="relative w-full max-w-sm"
                  onPointerDown={handlePause}
                  onPointerUp={handleResume}
                  onPointerLeave={handleResume}
                >
                     {/* Progress Bars */}
                    <div className="absolute top-4 left-4 right-4 flex items-center gap-1 z-10">
                        {stories.map((s, index) => (
                            <div key={s.id} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                                {index < page && <div className="h-full w-full bg-white rounded-xl" />}
                                {index === page && (
                                    <motion.div
                                        key={page}
                                        className="h-full w-full bg-white rounded-xl"
                                        style={{ transformOrigin: 'left', animationPlayState: isPaused ? 'paused' : 'running' }}
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: STORY_DURATION / 1000, ease: 'linear' }}
                                        onAnimationComplete={() => { if (!isPaused) goToPage(page + 1); }}
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                
                    <div className="w-full aspect-[9/16] flex items-center justify-center overflow-hidden rounded-2xl bg-gray-900 shadow-2xl">
                        <AnimatePresence>
                            <motion.div
                                key={page}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="absolute w-full h-full"
                            >
                                <img src={story.imageUrl} alt={story.author} className="w-full h-full object-cover"/>
                                <div className="absolute top-0 left-0 w-full p-4 pt-8 bg-gradient-to-b from-black/50 to-transparent">
                                    <p className="text-white font-bold">{story.author}</p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
                 <motion.button
                    onClick={handleNext}
                    className="hidden md:flex bg-white/30 text-white rounded-full p-2 transition-opacity hover:bg-white/50 absolute right-0 z-20"
                    aria-label="Next story"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                 >
                    <ChevronRightIcon />
                </motion.button>
            </div>
            

            {/* CTA Button */}
             {story.cta && (
                <motion.div
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.3 }}
                    className="absolute bottom-8 z-20"
                >
                    <motion.button
                        whileHover={{ scale: 1.05, y: -3, boxShadow: '0 15px 30px -5px rgba(79, 70, 229, 0.4)' }}
                        whileTap={{ scale: 0.98, y: 0 }}
                        onClick={handleCtaClick}
                        className="flex items-center justify-center bg-indigo-600 text-white font-bold text-sm px-5 py-3 rounded-2xl shadow-xl shadow-indigo-500/30 transition-shadow duration-300"
                    >
                        <BoltIcon />
                        <span>{story.cta.text}</span>
                    </motion.button>
                </motion.div>
            )}

            {/* Booking Options Modal */}
            <AnimatePresence>
            {showBookingOptions && (
                 <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={(e) => {
                        e.stopPropagation();
                        setShowBookingOptions(false)
                    }}
                    className="absolute inset-0 bg-black/50 z-30 flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white rounded-2xl p-6 w-full max-w-xs text-center shadow-xl"
                    >
                        <h3 className="font-bold text-lg text-gray-800">Выберите способ</h3>
                        <p className="text-sm text-gray-500 mt-1">Как вам удобнее записаться?</p>
                        <div className="mt-6 space-y-3">
                            <motion.button
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => { onTriggerSelfBook(); onClose(); }}
                                className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl"
                            >
                                Самостоятельно
                            </motion.button>
                            <motion.button
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => { onTriggerAiAssistant(); onClose(); }}
                                className="w-full bg-gray-100 text-gray-800 font-bold py-3 rounded-xl"
                            >
                                Помощь AI-ассистента
                            </motion.button>
                            <motion.button
                                whileHover={{ y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => { onTriggerRequestCallback(); onClose(); }}
                                className="w-full bg-gray-100 text-gray-800 font-bold py-3 rounded-xl"
                            >
                                Оставить заявку
                            </motion.button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
            </AnimatePresence>
            
            {/* Mobile Navigation Taps */}
            <button
                className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-1/3 z-10 md:hidden"
                onClick={handlePrev}
                aria-label="Previous story"
            />
            <button
                className="absolute right-0 top-1/2 -translate-y-1/2 h-full w-1/3 z-10 md:hidden"
                onClick={handleNext}
                aria-label="Next story"
            />

            <button onClick={onClose} className="absolute top-2 right-2 text-white bg-black/30 rounded-full p-1.5 z-30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </motion.div>
    );
};
