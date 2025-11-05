
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { SchoolData, Group } from '../types';
import { trackEvent } from '../services/analyticsService';

interface RequestCallbackModalProps {
    onClose: () => void;
    eventTitle?: string | null;
    groupForCallback?: Group | null;
    schoolData: SchoolData;
    branchId: string;
    onOpenLegalInfo: () => void;
}

const formatPhoneInput = (digits: string): string => {
    const numbers = digits.slice(0, 10);
    const length = numbers.length;
    
    if (length === 0) return '';

    let value = '+7 (';
    if (length > 0) {
        value += numbers.substring(0, 3);
    }
    if (length > 3) {
        value += `) ${numbers.substring(3, 6)}`;
    }
    if (length > 6) {
        value += `-${numbers.substring(6, 8)}`;
    }
    if (length > 8) {
        value += `-${numbers.substring(8, 10)}`;
    }
    return value;
};


const Spinner: React.FC = () => (
    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const PhoneIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);


export const RequestCallbackModal: React.FC<RequestCallbackModalProps> = ({ onClose, schoolData, eventTitle, groupForCallback, branchId, onOpenLegalInfo }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [hasAgreedPrivacy, setHasAgreedPrivacy] = useState(false);
    const [hasAgreedMarketing, setHasAgreedMarketing] = useState(false);
    const [view, setView] = useState<'form' | 'submitting' | 'submitted' | 'error' | 'contactOptions'>('form');

    const initialFocusRef = useRef<HTMLInputElement>(null);
    const lastFocusedElement = useRef<HTMLElement | null>(null);

    const legalName = useMemo(() => schoolData.contacts.legalName || 'Организации', [schoolData.contacts.legalName]);
    const brandName = useMemo(() => schoolData.contacts.brandName || schoolData.name, [schoolData.contacts.brandName, schoolData.name]);
    
    const title = useMemo(() => {
        if (view === 'submitted') return 'Заявка принята!';
        if (view === 'error') return 'Ошибка';
        if (view === 'contactOptions') return 'Связаться с нами';
        if (groupForCallback) return 'Подбор другой даты';
        return eventTitle ? 'Заявка на мероприятие' : 'Оставить заявку';
    }, [view, eventTitle, groupForCallback]);


    useEffect(() => {
        lastFocusedElement.current = document.activeElement as HTMLElement;
        initialFocusRef.current?.focus();
        return () => {
            lastFocusedElement.current?.focus();
        };
    }, []);

    const isFormValid = useMemo(() => {
        return name && phone.replace(/[^\d]/g, '').length === 11 && hasAgreedPrivacy;
    }, [name, phone, hasAgreedPrivacy]);

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        const prevPhone = phone;

        // Handle first digit typed into an empty field by showing the mask
        if (!prevPhone && input.length === 1 && /\d/.test(input)) {
            setPhone('+7 (');
            return;
        }

        // Handle deleting back to the mask prefix, then clear
        if (input === '+7 (' || input === '+7' || input === '+') {
            setPhone('');
            return;
        }

        // For all other cases, extract digits and format
        let digits = input.replace(/[^\d]/g, '');

        // Remove country code if present
        if (digits.startsWith('7')) {
            digits = digits.substring(1);
        }
        
        setPhone(formatPhoneInput(digits));
    };

    const submitForm = async () => {
        const contactData = {
            branchId: parseInt(branchId, 10),
            name,
            phone: `+${phone.replace(/[^\d]/g, '')}`,
            agreedMarketing: hasAgreedMarketing,
            ...(eventTitle && { event: eventTitle }),
            ...(groupForCallback && { event: `Просьба подобрать дату для группы: ${groupForCallback.name}` })
        };

        const response = await fetch('https://n8n.detiai.space/webhook/contact_card', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(contactData),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error('Contact form submission failed:', errorText);
            throw new Error(`Network response was not ok: ${response.statusText}`);
        }
        
        trackEvent('form_submission', { 
            form_name: 'request_callback', 
            event_title: eventTitle,
            group_name: groupForCallback?.name,
        });
        console.log('Contact data sent successfully:', contactData);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid || view === 'submitting') return;
        setView('submitting');
        try {
            await submitForm();
            setView('submitted');
        } catch (e) {
            setView('error');
        }
    };

    const renderContent = () => {
        switch (view) {
            case 'submitted': return (
                <div className="p-8 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </motion.div>
                    <p className="text-[var(--text-color-secondary)] mt-4 text-sm">Спасибо, {name}! Мы свяжемся с вами в ближайшее время{
                        eventTitle ? ` по поводу мероприятия "${eventTitle}"`
                        : groupForCallback ? ` для подбора даты в группу "${groupForCallback.name}"`
                        : '.'
                    }</p>
                    <button onClick={onClose} className="mt-6 w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700">Отлично!</button>
                </div>
            );
            case 'error': return (
                <div className="p-8 text-center">
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-red-100 dark:bg-red-900/50 rounded-full flex items-center justify-center mx-auto">
                       <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </motion.div>
                    <p className="text-[var(--text-color-secondary)] mt-4 text-sm">Не удалось отправить заявку. Попробуйте снова.</p>
                    <div className="mt-6 space-y-2">
                        <button onClick={handleSubmit} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700">Попробовать снова</button>
                        <button onClick={onClose} className="w-full text-[var(--text-color-secondary)] font-semibold py-2 rounded-lg hover:bg-[var(--bg-color)]">Отмена</button>
                    </div>
                </div>
            );
            case 'contactOptions': return (
                <div className="p-6">
                     <p className="text-sm text-center text-[var(--text-color-secondary)] -mt-2">Выберите удобный способ для связи.</p>
                     <div className="mt-4 space-y-3">
                         <a href={`tel:${schoolData.contacts.phone.replace(/[^\d+]/g, '')}`} className="w-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 font-bold py-3 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors flex items-center justify-center gap-3">
                            <PhoneIcon />
                            <span>Позвонить по телефону</span>
                        </a>
                        <a href={schoolData.contacts.whatsapp} target="_blank" rel="noopener noreferrer" className="w-full bg-green-500 text-white font-bold py-3 rounded-xl hover:bg-green-600 transition-colors flex items-center justify-center gap-3">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" className="h-6 w-6" />
                            <span>Написать в WhatsApp</span>
                        </a>
                        <a href={schoolData.contacts.vk} target="_blank" rel="noopener noreferrer" className="w-full bg-blue-500 text-white font-bold py-3 rounded-xl hover:bg-blue-600 transition-colors flex items-center justify-center gap-3">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/f/f3/VK_Compact_Logo_%282021-present%29.svg" alt="VK" className="h-6 w-6" />
                            <span>Написать в ВКонтакте</span>
                        </a>
                     </div>
                     <button onClick={() => setView('form')} className="mt-2 w-full text-[var(--text-color-secondary)] font-semibold py-2 rounded-lg hover:bg-[var(--bg-color)] transition-colors">Назад</button>
                </div>
            );
            default: return (
                <form onSubmit={handleSubmit} className="p-6">
                    <div className="mb-4 text-center bg-[var(--bg-color)]/80 p-3 rounded-lg border-2 border-dashed border-[var(--border-color)]">
                        <p className="font-bold text-[var(--text-color-primary)] text-sm">{schoolData.name}</p>
                        <p className="text-xs text-[var(--text-color-secondary)] mt-0.5">{schoolData.address}</p>
                    </div>
                    
                    <p className="text-sm text-center text-[var(--text-color-secondary)]">
                        {eventTitle 
                            ? <>Мероприятие: <span className="font-semibold">{eventTitle}</span></>
                            : groupForCallback
                            ? <>Оставьте ваши данные, и мы свяжемся с вами для подбора удобного времени в группу "{groupForCallback.name}".</>
                            : 'Оставьте ваши данные, и мы свяжемся с вами для консультации.'
                        }
                    </p>
                    <div className="mt-4 space-y-3">
                        <input ref={initialFocusRef} type="text" placeholder="Ваше имя" value={name} onChange={e => setName(e.target.value)} required className="w-full px-4 py-3 bg-[var(--bg-color)] rounded-lg border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"/>
                        <input 
                            type="tel" 
                            placeholder="+7 (999) 999-99-99" 
                            value={phone} 
                            onChange={handlePhoneChange} 
                            required 
                            className="w-full px-4 py-3 bg-[var(--bg-color)] rounded-lg border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"
                        />
                    </div>
                    <div className="mt-4 space-y-2 text-xs text-[var(--text-color-secondary)]">
                        <label className="flex items-start">
                            <input 
                                type="checkbox" 
                                checked={hasAgreedPrivacy} 
                                onChange={() => setHasAgreedPrivacy(!hasAgreedPrivacy)}
                                className="mt-0.5 h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded shrink-0"
                            />
                            <span className="ml-2">
                                Я соглашаюсь с <a href="https://docs.google.com/document/d/1ljN9xSj8Gkk-IKM2MwKXP8itQsnte4J4ZQ0UvRdOTw0/edit?tab=t.0" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-500 dark:hover:text-indigo-400">Политикой обработки персональных данных</a> и на передачу моих контактов <button type="button" onClick={onOpenLegalInfo} className="font-semibold underline hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">{legalName}</button> («{brandName}») для связи по моей заявке.
                            </span>
                        </label>
                        <label className="flex items-start">
                            <input 
                                type="checkbox" 
                                checked={hasAgreedMarketing} 
                                onChange={() => setHasAgreedMarketing(!hasAgreedMarketing)}
                                className="mt-0.5 h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded shrink-0"
                            />
                            <span className="ml-2">
                                Я даю согласие <button type="button" onClick={onOpenLegalInfo} className="font-semibold underline hover:text-indigo-600 dark:hover:text-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded">{legalName}</button> на получение сообщений и информационно-рекламной рассылки.
                            </span>
                        </label>
                    </div>
                    <div className="mt-4">
                        <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={!isFormValid || view === 'submitting'} className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center h-12">
                            {view === 'submitting' ? <Spinner /> : 'Отправить'}
                        </motion.button>
                         <button type="button" onClick={() => setView('contactOptions')} className="mt-1.5 w-full text-center bg-transparent border-2 border-dashed border-gray-300 dark:border-gray-600 text-[var(--text-color-secondary)] font-bold text-sm px-5 py-2.5 rounded-xl transition-colors hover:bg-gray-100/50 dark:hover:bg-gray-800/50">Связаться с нами</button>
                        <p className="mt-2 text-xs text-[var(--text-color-secondary)] text-center">
                            Нажимая на кнопку, я соглашаюсь с условиями <a href="https://detiai.ru/license-agreement" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-600 dark:hover:text-indigo-400">Лицензионного соглашения</a> и <a href="https://detiai.ru/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-600 dark:hover:text-indigo-400">Политики конфиденциальности</a>
                        </p>
                    </div>
                </form>
            );
        }
    }

    return (
        <motion.div
            key="request-callback"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[var(--bg-color)] z-20 flex flex-col h-screen"
        >
             <header className="flex-shrink-0 bg-[var(--card-bg-color)]/80 backdrop-blur-lg border-b border-[var(--border-color)]">
                <div className="max-w-lg md:max-w-4xl mx-auto flex items-center justify-between p-2.5 h-16">
                    <div className="w-12 flex justify-start">
                        <button onClick={onClose} className="p-2">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                        </button>
                    </div>
                    <h1 className="text-lg font-bold text-[var(--text-color-primary)] truncate">{title}</h1>
                    <div className="w-12"></div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-4 flex items-center justify-center">
                <div className="w-full max-w-sm bg-[var(--card-bg-color)] rounded-2xl shadow-xl border border-[var(--border-color)]">
                    <AnimatePresence mode="wait">
                       <motion.div
                         key={view}
                         initial={{ opacity: 0, x: 50 }}
                         animate={{ opacity: 1, x: 0 }}
                         exit={{ opacity: 0, x: -50 }}
                         transition={{ duration: 0.15 }}
                       >
                         {renderContent()}
                       </motion.div>
                    </AnimatePresence>
                </div>
            </main>
        </motion.div>
    );
};
