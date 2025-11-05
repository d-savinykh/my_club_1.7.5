import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { ChatMessage, Direction } from '../types';
import { MessageAuthor } from '../types';
import { getAiResponse, initChat } from '../services/geminiService';

interface AiChatOverlayProps {
    onClose: () => void;
    onAiBooking: (details: { groupName?: string }) => void;
    initialMessage?: string | null;
    directions: Direction[];
}

const ErrorIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
    </svg>
);

const SendIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
);

const ChatBubble: React.FC<{ message: ChatMessage, onOptionClick: (option: string, action?: ChatMessage['action']) => void }> = ({ message, onOptionClick }) => {
    const isUser = message.author === MessageAuthor.USER;
    const isError = message.isError;

    const bubbleClasses = isUser 
        ? 'bg-blue-500 text-white rounded-br-lg' 
        : isError 
            ? 'bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-300 rounded-bl-lg' 
            : 'bg-[var(--card-bg-color)] text-[var(--text-color-primary)] rounded-bl-lg';

    // Handle potential booking action from AI
    useEffect(() => {
        if (message.action && message.action.name === 'PREFILL_BOOKING' && message.action.details.groupName) {
            onOptionClick(message.text, message.action);
        }
    }, [message.action, onOptionClick, message.text]);

    return (
        <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`max-w-xs md:max-w-md rounded-2xl px-4 py-3 ${bubbleClasses}`}
            >
                <div className="flex items-start text-sm">
                  {isError && <ErrorIcon />}
                  <p className="whitespace-pre-wrap">{message.text}</p>
                </div>
            </motion.div>
        </div>
    );
};

export const AiChatOverlay: React.FC<AiChatOverlayProps> = ({ onClose, onAiBooking, initialMessage, directions }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(true);
    const chatEndRef = useRef<HTMLDivElement>(null);
    
    const handleUserResponse = async (text: string, action?: ChatMessage['action']) => {
        if (!text.trim()) return;

        if (action && action.name === 'PREFILL_BOOKING' && action.details.groupName) {
            onAiBooking({ groupName: action.details.groupName });
            return;
        }

        const newUserMessage: ChatMessage = { author: MessageAuthor.USER, text };
        setMessages(prev => [...prev, newUserMessage]);
        setIsTyping(true);
        setInputValue(''); // Clear input after sending

        const aiResponse = await getAiResponse(text);
        setMessages(prev => [...prev, aiResponse]);
        setIsTyping(false);
    }
    
    useEffect(() => {
        initChat(directions);
        
        if (initialMessage) {
            handleUserResponse(initialMessage);
        } else {
            const timer = setTimeout(async () => {
                const response = await getAiResponse('INITIAL_MESSAGE');
                setMessages([response]);
                setIsTyping(false);
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [initialMessage, directions]);


    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);
    
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        handleUserResponse(inputValue);
    }

    return (
        <div
            className="w-full md:max-w-md bg-[var(--bg-color)] h-full flex flex-col mx-auto"
            onClick={(e) => e.stopPropagation()}
        >
            <div className="flex-grow p-4 space-y-4 overflow-y-scroll">
                {messages.map((msg, i) => <ChatBubble key={i} message={msg} onOptionClick={handleUserResponse} />)}
                {isTyping && (
                    <motion.div 
                        initial={{ opacity: 0 }} 
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                    >
                        <div className="bg-[var(--card-bg-color)] rounded-2xl rounded-bl-lg px-4 py-3 inline-flex items-center space-x-1">
                            <span className="w-2 h-2 bg-[var(--text-color-secondary)]/50 rounded-full animate-pulse delay-0"></span>
                            <span className="w-2 h-2 bg-[var(--text-color-secondary)]/50 rounded-full animate-pulse delay-150"></span>
                            <span className="w-2 h-2 bg-[var(--text-color-secondary)]/50 rounded-full animate-pulse delay-300"></span>
                        </div>
                    </motion.div>
                )}
                <div ref={chatEndRef}></div>
            </div>
            <div className="p-4 border-t border-[var(--border-color)] bg-[var(--card-bg-color)] flex-shrink-0">
                <form onSubmit={handleFormSubmit} className="flex items-center gap-2">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Напишите сообщение..."
                        disabled={isTyping}
                        className="w-full px-4 py-2 bg-[var(--bg-color)] rounded-full border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"
                    />
                    <button
                        type="submit"
                        disabled={isTyping || !inputValue.trim()}
                        className="p-2 bg-blue-500 text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <SendIcon />
                    </button>
                </form>
            </div>
        </div>
    );
};