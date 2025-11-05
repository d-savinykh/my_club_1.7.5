import React, { useState, useMemo, useEffect, useRef } from 'react';
import type { VideoReview } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

interface VideoReviewViewerProps {
    reviews: VideoReview[];
    initialReviewId: number;
    onClose: () => void;
}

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

const PlayIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
    </svg>
);

const PauseIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
    </svg>
);


export const VideoReviewViewer: React.FC<VideoReviewViewerProps> = ({ reviews, initialReviewId, onClose }) => {
    const initialIndex = useMemo(() => reviews.findIndex(r => r.id === initialReviewId), [reviews, initialReviewId]);
    const [page, setPage] = useState(initialIndex >= 0 ? initialIndex : 0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [progress, setProgress] = useState(0);

    const videoRef = useRef<HTMLVideoElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const review = reviews[page];

    useEffect(() => {
        containerRef.current?.focus();
    }, []);

    useEffect(() => {
        setProgress(0);
        setIsPlaying(true);
        videoRef.current?.load();
        videoRef.current?.play().catch(e => console.error("Autoplay failed", e));
    }, [page]);
    
    const goToPage = (newIndex: number) => {
        if (newIndex >= 0 && newIndex < reviews.length) {
            setPage(newIndex);
        } else {
            onClose();
        }
    };

    const handlePrev = (e: React.MouseEvent) => {
        e.stopPropagation();
        goToPage(page - 1);
    };
    
    const handleNext = (e: React.MouseEvent) => {
        e.stopPropagation();
        goToPage(page + 1);
    };
    
    const handleVideoClick = () => {
        if (videoRef.current) {
            if (isPlaying) {
                videoRef.current.pause();
                setIsPlaying(false);
            } else {
                videoRef.current.play();
                setIsPlaying(true);
            }
        }
    };

    const handleTimeUpdate = () => {
        if (videoRef.current) {
            const currentProgress = (videoRef.current.currentTime / videoRef.current.duration) * 100;
            setProgress(currentProgress);
        }
    };

    const handleVideoEnd = () => {
        goToPage(page + 1);
    }
    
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
            aria-label="Просмотр видео-отзывов"
            ref={containerRef}
            tabIndex={-1}
        >
            <div className="relative w-full max-w-lg flex justify-center items-center">
                <motion.button
                    onClick={handlePrev}
                    disabled={page === 0}
                    className="hidden md:flex bg-white/30 text-white rounded-full p-2 disabled:opacity-30 transition-opacity hover:bg-white/50 absolute left-0 z-20"
                    aria-label="Previous review"
                >
                    <ChevronLeftIcon />
                </motion.button>

                <div className="relative w-full max-w-sm" onClick={(e) => { e.stopPropagation(); handleVideoClick(); }}>
                    <div className="absolute top-4 left-4 right-4 flex items-center gap-1 z-10">
                        {reviews.map((r, index) => (
                            <div key={r.id} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                                {index < page && <div className="h-full w-full bg-white" />}
                                {index === page && <div className="h-full bg-white" style={{ width: `${progress}%` }} />}
                            </div>
                        ))}
                    </div>
                
                    <div className="w-full aspect-[9/16] flex items-center justify-center overflow-hidden rounded-2xl bg-gray-900 shadow-2xl">
                         <AnimatePresence>
                            {!isPlaying && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 1.2 }} 
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 1.2 }}
                                    className="absolute z-20"
                                >
                                    <PlayIcon />
                                </motion.div>
                            )}
                        </AnimatePresence>
                        
                        <video 
                            ref={videoRef}
                            key={review.id}
                            src={review.videoUrl}
                            onTimeUpdate={handleTimeUpdate}
                            onEnded={handleVideoEnd}
                            playsInline
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute top-0 left-0 w-full p-4 pt-8 bg-gradient-to-b from-black/50 to-transparent">
                            <p className="text-white font-bold">{review.author}</p>
                            <p className="text-white/80 text-sm">{review.childInfo}</p>
                        </div>
                    </div>
                </div>

                 <motion.button
                    onClick={handleNext}
                    disabled={page === reviews.length - 1}
                    className="hidden md:flex bg-white/30 text-white rounded-full p-2 disabled:opacity-30 transition-opacity hover:bg-white/50 absolute right-0 z-20"
                    aria-label="Next review"
                 >
                    <ChevronRightIcon />
                </motion.button>
            </div>
            
            {/* Mobile Navigation Taps */}
            <button
                className="absolute left-0 top-1/2 -translate-y-1/2 h-full w-1/3 z-10 md:hidden"
                onClick={handlePrev}
                aria-label="Previous review"
            />
            <button
                className="absolute right-0 top-1/2 -translate-y-1/2 h-full w-1/3 z-10 md:hidden"
                onClick={handleNext}
                aria-label="Next review"
            />

            <button onClick={onClose} className="absolute top-2 right-2 text-white bg-black/30 rounded-full p-1.5 z-30">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
        </motion.div>
    );
};