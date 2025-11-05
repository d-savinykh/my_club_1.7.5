


import React from 'react';
import type { Event } from '../types';
import { motion } from 'framer-motion';

interface EventsBlockProps {
  events: Event[];
  onBookClick: (eventTitle: string) => void;
  onDetailsClick: (event: Event) => void;
  isLoading: boolean;
}

const CalendarIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>;

const EventCard: React.FC<{ event: Event, onBookClick: (title: string) => void, onDetailsClick: (event: Event) => void }> = ({ event, onBookClick, onDetailsClick }) => (
    <motion.div 
        onClick={() => onDetailsClick(event)}
        className="bg-[var(--card-bg-color)] rounded-2xl overflow-hidden border border-[var(--border-color)] flex flex-col sm:flex-row items-center gap-6 p-6 cursor-pointer"
        whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.07), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
        transition={{ type: 'spring', stiffness: 300 }}
    >
        <img src={event.imageUrl} alt={event.title} className="w-full h-32 sm:w-24 sm:h-24 object-cover rounded-xl flex-shrink-0"/>
        <div className="flex-grow w-full mt-4 sm:mt-0 text-center sm:text-left">
            <div className="inline-flex items-center gap-2 bg-[var(--accent-bg-very-subtle)] text-[var(--accent-text-subtle)] dark:text-[var(--accent-text-strong)] px-3 py-1 rounded-full text-xs font-semibold">
                <CalendarIcon className="w-4 h-4" />
                <span>{event.dateDescription}</span>
            </div>
            <h4 className="mt-2 font-extrabold text-lg text-[var(--text-color-primary)] leading-tight">{event.title}</h4>
            <p className="mt-2 text-[var(--text-color-secondary)] text-sm">{event.description.split('\n')[0]}</p>
            <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <motion.button
                    onClick={(e) => { e.stopPropagation(); onDetailsClick(event); }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="text-[var(--text-color-secondary)] font-semibold text-xs px-4 py-2 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:bg-[var(--bg-color)] transition-colors"
                >
                    Подробнее
                </motion.button>
                <motion.button
                    onClick={(e) => { e.stopPropagation(); onBookClick(event.title); }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[var(--accent-bg-subtle)] text-[var(--accent-text-subtle)] font-bold text-sm px-4 py-2 rounded-lg hover:bg-[var(--accent-border-subtle)] transition-colors"
                >
                    Оставить заявку
                </motion.button>
            </div>
        </div>
    </motion.div>
);

const EventSkeleton: React.FC = () => (
    <div className="bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)] flex flex-col sm:flex-row items-center gap-6 p-6 animate-pulse">
        <div className="w-full h-32 sm:w-24 sm:h-24 bg-gray-200 dark:bg-gray-700 rounded-xl flex-shrink-0"></div>
        <div className="flex-grow w-full mt-4 sm:mt-0 text-center sm:text-left">
            <div className="h-6 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-full mx-auto sm:mx-0"></div>
            <div className="mt-3 h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded-md mx-auto sm:mx-0"></div>
            <div className="mt-2 h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-md mx-auto sm:mx-0"></div>
            <div className="mt-4 flex items-center justify-center sm:justify-start gap-3">
                <div className="h-9 w-24 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                <div className="h-9 w-32 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
            </div>
        </div>
    </div>
);


export const EventsBlock: React.FC<EventsBlockProps> = ({ events, onBookClick, onDetailsClick, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-4">
        <EventSkeleton />
        <EventSkeleton />
      </div>
    );
  }

  if (events.length === 0) {
    return <p className="text-center text-sm text-[var(--text-color-secondary)] py-4">В данный момент мероприятий нет.</p>;
  }
  
  return (
    <div className="space-y-4">
      {events.map((event) => (
        <EventCard key={event.id} event={event} onBookClick={onBookClick} onDetailsClick={onDetailsClick} />
      ))}
    </div>
  );
};