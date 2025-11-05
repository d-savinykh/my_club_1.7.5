import React, { useState, useMemo, useRef } from 'react';
import type { BookingDetails, Group, Specialist, SchoolData } from '../types';
import { GroupStatus } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { trackEvent } from '../services/analyticsService';

interface InlineBookingFormProps {
    details: BookingDetails;
    group: Group;
    schoolData: SchoolData;
    onSuccess: () => void;
    onCancel: () => void;
    onHowToFindClick: () => void;
    onOpenLegalInfo: () => void;
    isOtherDateRequest?: boolean;
    branchId: string;
}

const MONTH_NAMES_GENITIVE = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];

const formatFullDate = (date: Date): string => {
    const day = date.getDate();
    const month = MONTH_NAMES_GENITIVE[date.getMonth()];
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    return `${day} ${month} в ${hours}:${minutes}`;
};

const formatLocalDateForApi = (date: Date): string => {
    const pad = (num: number) => num.toString().padStart(2, '0');
    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1);
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());
    const seconds = pad(date.getSeconds());
    return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
};

const parseAgeRange = (ageString: string): { min: number, max: number } => {
    const numbers = ageString.match(/\d+/g);
    if (!numbers || numbers.length === 0) return { min: 0, max: 99 };
    
    const numericAges = numbers.map(n => parseInt(n, 10));
    const min = Math.min(...numericAges);
    const max = Math.max(...numericAges);
    
    return { min, max };
};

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

const ConfettiPiece: React.FC = () => {
    const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    const randomX = Math.random() * 100;
    const randomDuration = Math.random() * 1.5 + 1;
    const randomDelay = Math.random() * 0.5;

    return (
         <motion.div
            className="absolute w-2 h-4"
            style={{
                left: `${randomX}%`,
                top: '-20px',
                backgroundColor: randomColor,
                borderRadius: '50%',
            }}
            initial={{ y: 0, opacity: 1, rotate: Math.random() * 360 }}
            animate={{
                y: '120vh',
                opacity: 0,
                rotate: Math.random() * 720 + 360,
            }}
            transition={{
                duration: randomDuration,
                ease: 'linear',
                delay: randomDelay,
            }}
        />
    )
}

const Confetti: React.FC = () => {
    return (
        <div className="absolute inset-0 z-50 pointer-events-none">
            {Array.from({ length: 100 }).map((_, i) => <ConfettiPiece key={i} />)}
        </div>
    )
}

const generateCalendarLink = (group: Group, date: Date, schoolData: SchoolData) => {
    const startTime = date;
    const endTime = new Date(startTime.getTime() + group.durationMinutes * 60000);

    const toUTC = (d: Date) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
    
    const icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'BEGIN:VEVENT',
        `SUMMARY:Пробное занятие: ${group.name}`,
        `DTSTART:${toUTC(startTime)}`,
        `DTEND:${toUTC(endTime)}`,
        `LOCATION:${schoolData.address}`,
        'DESCRIPTION:Подготовьте спортивную форму и воду. До встречи!',
        'END:VEVENT',
        'END:CALENDAR'
    ].join('\n');
    
    return `data:text/calendar;charset=utf8,${encodeURIComponent(icsContent)}`;
}


export const InlineBookingForm: React.FC<InlineBookingFormProps> = ({ details, group, schoolData, onSuccess, onCancel, onHowToFindClick, onOpenLegalInfo, isOtherDateRequest, branchId }) => {
    const [parentName, setParentName] = useState('');
    const [childName, setChildName] = useState('');
    const [childAge, setChildAge] = useState('');
    const [phone, setPhone] = useState('');
    const [hasAgreedPrivacy, setHasAgreedPrivacy] = useState(false);
    const [hasAgreedMarketing, setHasAgreedMarketing] = useState(false);

    const [view, setView] = useState<'form' | 'confirmAge' | 'submitting' | 'submitted' | 'error'>('form');
    
    const isWaitingList = details.groupStatus === GroupStatus.FULL;
    const isPreRegistration = details.groupStatus === GroupStatus.PRE_REGISTRATION;
    const formRef = useRef<HTMLFormElement>(null);

    const isFormValid = useMemo(() => {
        return parentName && childName && childAge && phone.replace(/[^\d]/g, '').length === 11 && hasAgreedPrivacy;
    }, [parentName, childName, childAge, phone, hasAgreedPrivacy]);
    
    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const input = e.target.value;
        const prevPhone = phone;

        if (!prevPhone && input.length === 1 && /\d/.test(input)) {
            setPhone('+7 ('); return;
        }
        if (input === '+7 (' || input === '+7' || input === '+') {
            setPhone(''); return;
        }
        let digits = input.replace(/[^\d]/g, '');
        if (digits.startsWith('7')) {
            digits = digits.substring(1);
        }
        setPhone(formatPhoneInput(digits));
    };
    
    const submitForm = async () => {
        if (navigator.vibrate) {
            navigator.vibrate([100, 30, 100]);
        }
        
        const bookingData = {
            branchId: parseInt(branchId, 10),
            groupId: group.id,
            parentName,
            childName,
            childAge,
            phone: `+${phone.replace(/[^\d]/g, '')}`,
            bookingDetails: {
                ...details,
                trialDate: details.trialDate ? formatLocalDateForApi(details.trialDate) : undefined,
            },
            agreedMarketing: hasAgreedMarketing,
        };
        
        try {
            const response = await fetch('https://n8n.detiai.space/webhook/booking_card', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(bookingData)
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Booking submission failed:', errorText);
                throw new Error(`Network response was not ok: ${response.statusText}`);
            }
            
            trackEvent('form_submission', {
                form_name: 'trial_booking',
                groupName: group.name,
                groupAge: group.age,
                groupStatus: group.status
            });

            console.log("Booking data sent successfully:", bookingData);
        } catch(e) {
            console.error("Error submitting form:", e);
            throw e; // re-throw to be caught by proceedToSubmit
        }
    };

    const proceedToSubmit = async () => {
         setView('submitting');
         try {
            await submitForm();
            setView('submitted');
         } catch(e) {
            setView('error');
         }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!isFormValid || view === 'submitting') return;
        
        const age = parseInt(childAge, 10);
        
        // Split group age string by comma and check if child age is in the list.
        const groupAges = details.groupAge.split(',').map(s => parseInt(s.trim(), 10));
        
        if (groupAges.includes(age) || isWaitingList || isOtherDateRequest || isPreRegistration) {
            proceedToSubmit();
        } else {
            setView('confirmAge');
        }
    };
    
    const getTitle = () => {
        if (isOtherDateRequest) return 'Подбор другой даты';
        if (isWaitingList) return 'Запись в лист ожидания';
        if (isPreRegistration) return 'Предварительная запись';
        return 'Подтверждение записи';
    }
    
    const scheduleText = useMemo(() => {
        return group.schedule ? `${Object.entries(group.schedule).map(([day, time]) => `${day} ${time}`).join(', ')}` : 'уточняется';
    }, [group.schedule]);

    const handleShare = () => {
        if (!details.trialDate) return;
        
        const shareData = {
            title: `Запись в ${schoolData.name}`,
            text: `Я записал(а) ребенка (${childName}) на пробное занятие по баскетболу в школу "${schoolData.name}"!\n\nГруппа: "${group.name}" (${group.age})\nРасписание группы: ${scheduleText}\n\nКогда: ${formatFullDate(details.trialDate)}\nАдрес: ${schoolData.address}`,
            url: schoolData.contacts.website,
        };

        if (navigator.share) {
            navigator.share(shareData).catch(console.error);
        } else {
            navigator.clipboard.writeText(`${shareData.text}\n\nПодробнее: ${shareData.url}`);
            alert('Информация о записи скопирована в буфер обмена!');
        }
    };

    const animationKey = (currentView: typeof view) => {
      if (currentView === 'submitting') return 'form';
      return currentView;
    };

    const renderContent = () => {
        switch(view) {
            case 'submitted': return (
                <div className="p-6 text-center relative overflow-hidden">
                    <Confetti />
                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mx-auto">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                    </motion.div>
                    <h2 className="text-2xl font-bold mt-4 text-[var(--text-color-primary)]">Добро пожаловать в команду!</h2>
                    <p className="text-[var(--text-color-secondary)] mt-2 text-sm">{
                      isWaitingList 
                        ? `Спасибо, ${parentName}! Мы сообщим, как только в группе "${group.name}" появится место для ${childName}.`
                        : isPreRegistration
                        ? `Спасибо, ${parentName}! Вы успешно записаны в лист предзаписи в группу "${group.name}" для ${childName}. Мы свяжемся с вами, как только набор будет открыт.`
                        : isOtherDateRequest
                        ? `Спасибо, ${parentName}! Мы свяжемся с вами в ближайшее время, чтобы подобрать удобную дату для ${childName}.`
                        : `Отлично, ${parentName}! ${childName} записан на пробное занятие в школу баскетбола "${schoolData.name}". До встречи!`
                    }</p>
                    
                    <div className="mt-4 text-left bg-gray-50 dark:bg-gray-800 p-4 rounded-xl space-y-3">
                        <div className="text-sm text-[var(--text-color-primary)] space-y-1 font-semibold">
                            <p>Группа: «{group.name}» ({group.age})</p>
                            <p>Расписание: {scheduleText}</p>
                            
                            {!isWaitingList && !isPreRegistration && !isOtherDateRequest && details.trialDate && (
                                <>
                                    <p className="pt-2 mt-2 border-t border-[var(--border-color)]">📍 Где: {schoolData.address}</p>
                                    <p>🗓️ Когда: {formatFullDate(details.trialDate)}</p>
                                </>
                            )}
                        </div>
                        
                        {!isWaitingList && !isPreRegistration && !isOtherDateRequest && details.trialDate && (
                            <>
                             {group.takeWith && group.takeWith.trim() !== '' && (
                                 <div className="text-sm text-[var(--text-color-primary)] space-y-1 pt-2 mt-2 border-t border-[var(--border-color)]">
                                     {group.takeWith.split('\n').filter(item => item.trim() !== '').map((item, index) => (
                                         <p key={index}>✓ {item}</p>
                                     ))}
                                 </div>
                             )}
                             <div className="flex gap-2 pt-2">
                                <a href={generateCalendarLink(group, details.trialDate, schoolData)} download="trial_lesson.ics" className="flex-1 text-center bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold py-2 px-2 rounded-lg">Добавить в календарь</a>
                                <button onClick={onHowToFindClick} className="flex-1 text-center bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 text-xs font-bold py-2 px-2 rounded-lg">Как нас найти?</button>
                             </div>
                            </>
                        )}
                    </div>
                    
                    {!isWaitingList && !isPreRegistration && !isOtherDateRequest && details.trialDate && (
                         <div className="mt-4 space-y-2">
                            <button onClick={handleShare} className="w-full bg-blue-500 text-white font-bold py-2.5 rounded-xl text-sm hover:bg-blue-600 transition-colors">Поделиться записью</button>
                         </div>
                    )}
                    <button 
                        onClick={onSuccess} 
                        className="mt-4 w-full bg-gray-100 dark:bg-gray-700 text-[var(--text-color-primary)] font-bold py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                    >
                        Готово
                    </button>
                </div>
            );
            case 'confirmAge': return (
                <div className="p-6 text-center">
                    <h2 className="text-lg font-bold text-[var(--text-color-primary)]">Проверьте возраст</h2>
                    <p className="text-[var(--text-color-secondary)] mt-2 text-sm">Возраст ребенка (<span className="font-semibold">{childAge} лет</span>) не соответствует группе "{details.groupName}" (<span className="font-semibold">{details.groupAge}</span>). Продолжить?</p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                        <button onClick={() => setView('form')} className="bg-gray-100 dark:bg-gray-700 text-[var(--text-color-primary)] font-bold py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">Назад</button>
                        <button onClick={proceedToSubmit} className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700">Да, все верно</button>
                    </div>
                </div>
            );
            case 'error': return (
                 <div className="p-6 text-center">
                    <h2 className="text-lg font-bold text-[var(--text-color-primary)]">Ошибка отправки</h2>
                    <p className="text-[var(--text-color-secondary)] mt-2 text-sm">Пожалуйста, проверьте соединение и попробуйте снова.</p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                        <button onClick={onCancel} className="bg-gray-100 dark:bg-gray-700 text-[var(--text-color-primary)] font-bold py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">Отмена</button>
                        <button onClick={proceedToSubmit} className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700">Попробовать</button>
                    </div>
                </div>
             );
            default:
                const legalName = schoolData.contacts.legalName || 'Организации';
                const brandName = schoolData.contacts.brandName || schoolData.name;
                return (
                <form ref={formRef} onSubmit={handleSubmit} className="p-6">
                     <fieldset disabled={view === 'submitting'} className="space-y-3">
                        <div>
                            <h2 className="text-xl font-bold text-[var(--text-color-primary)] text-center">{getTitle()}</h2>
                            <div className="mt-1 text-sm text-[var(--text-color-secondary)] space-y-0.5 text-center">
                                {!isWaitingList && !isPreRegistration && !isOtherDateRequest && details.trialDate && (
                                   <p>Дата: <span className="font-semibold text-[var(--text-color-primary)]">{formatFullDate(details.trialDate)}</span></p>
                                )}
                            </div>
                        </div>
                        <div className="!mt-4 text-left bg-gray-50 dark:bg-gray-800 p-4 rounded-xl space-y-1 border border-[var(--border-color)]">
                            <p className="text-sm font-semibold text-[var(--text-color-primary)]">Группа: «{group.name}» ({group.age})</p>
                            {group.schedule && <p className="text-sm text-[var(--text-color-secondary)]">Расписание: {Object.entries(group.schedule).map(([day, time]) => `${day} ${time}`).join(' | ')}</p>}
                        </div>
                        <input type="text" placeholder="Имя родителя" value={parentName} onChange={e => setParentName(e.target.value)} required className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 rounded-lg border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"/>
                        <div className="flex gap-2">
                            <input type="text" placeholder="Имя ребенка" value={childName} onChange={e => setChildName(e.target.value)} required className="w-2/3 px-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 rounded-lg border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"/>
                            <input type="number" placeholder="Возраст" value={childAge} onChange={e => setChildAge(e.target.value.replace(/\D/g, ''))} required className="w-1/3 px-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 rounded-lg border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"/>
                        </div>
                        <input type="tel" placeholder="+7 (999) 999-99-99" value={phone} onChange={handlePhoneChange} required className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-400 rounded-lg border-transparent focus:border-indigo-500 focus:ring-indigo-500 text-sm"/>
                        
                        <div className="space-y-2 text-xs text-[var(--text-color-secondary)]">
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
                    </fieldset>
                    <div className="pt-2">
                        <div className="grid grid-cols-2 gap-2">
                            <button type="button" onClick={onCancel} disabled={view === 'submitting'} className="bg-gray-100 dark:bg-gray-800 text-[var(--text-color-primary)] font-bold py-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors disabled:opacity-50">Отмена</button>
                            <motion.button type="submit" whileTap={{scale: 0.98}} disabled={!isFormValid || view === 'submitting'} className="bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center justify-center">
                                {view === 'submitting' ? <Spinner /> : (isWaitingList || isPreRegistration ? 'Оставить заявку' : 'Записаться')}
                            </motion.button>
                        </div>
                        <p className="mt-2 text-xs text-gray-500 dark:text-gray-400 text-center">
                           Нажимая на кнопку, я соглашаюсь с условиями <a href="https://detiai.ru/license-agreement" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-500 dark:hover:text-indigo-400">Лицензионного соглашения</a> и <a href="https://detiai.ru/privacy" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-500 dark:hover:text-indigo-400">Политики конфиденциальности</a>
                        </p>
                    </div>
                </form>
            );
        }
    }

    return (
        <div className="border-t border-gray-200/60 dark:border-gray-700/60">
             <AnimatePresence mode="wait">
               <motion.div
                 key={animationKey(view)}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 transition={{ duration: 0.2 }}
               >
                 {renderContent()}
               </motion.div>
            </AnimatePresence>
        </div>
    );
};