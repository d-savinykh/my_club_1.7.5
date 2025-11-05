
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { defaultSchoolData, stories } from './constants';
import { AppState } from './types';
import type { SchoolData, Direction, Specialist, Group, VideoReview, Story, Event, Price, Promotion, Product, Review, Faq, Country, City, BranchSummary } from './types';
import { SplashSchool } from './components/SplashSchool';
import { Footer } from './components/Footer';
import { AiChatOverlay } from './components/AiChatOverlay';
import { SpecialistModal } from './components/SpecialistModal';
import { ScheduleBlock } from './components/ScheduleBlock';
import { AboutBlock } from './components/AboutBlock';
import { EventsBlock } from './components/EventsBlock';
import { PricingBlock } from './components/PricingBlock';
import { ProductsBlock } from './components/ProductsBlock';
import { ReviewsBlock } from './components/ReviewsBlock';
import { RequestCallbackModal } from './components/RequestCallbackModal';
import { FaqBlock } from './components/FaqBlock';
import { HowToFindModal } from './components/HowToFindModal';
import { ExitIntentModal } from './components/ExitIntentModal';
import { VideoReviewViewer } from './components/VideoReviewViewer';
import { StoryViewer } from './components/StoryViewer';
import { FloatingHeader } from './components/FloatingHeader';
import { InlineBookingForm } from './components/InlineBookingForm';
import { GroupStatus } from './types';
import { GroupDetailsModal } from './components/GroupDetailsModal';
import { EventDetailsModal } from './components/EventDetailsModal';
import { getAiResponse, initChat } from './services/geminiService';
import { LegalInfoModal } from './components/LegalInfoModal';
import { Section } from './components/Section';
import { ScrollProgressIndicator } from './components/ScrollProgressIndicator';
import { ThemeSwitcher } from './components/ThemeSwitcher';
import { initAnalytics, trackEvent } from './services/analyticsService';
import { DevMenu } from './components/DevMenu';


// --- Icons ---
const LocationIcon: React.FC<{className?: string}> = ({className}) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>;
const WebsiteIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/></svg>;
const PhoneContactIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>;
const AiIcon: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>;
const PhoneIconForFAB: React.FC<{ className?: string }> = ({ className }) => <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
const GiftIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>;
const BackIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>;
const Spinner: React.FC = () => <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-500"></div>;


// --- Helper Components ---
const AboutContent: React.FC<{ schoolData: SchoolData }> = ({ schoolData }) => {
    return (
        <div className="bg-[var(--card-bg-color)] rounded-2xl p-6 border border-[var(--border-color)]">
            <p className="text-[var(--text-color-secondary)] leading-relaxed text-center">{schoolData.about}</p>
        </div>
    );
};

const ContactsContent: React.FC<{ schoolData: SchoolData }> = ({ schoolData }) => {
    const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, url: string, label: string) => {
        event.preventDefault(); 
        trackEvent('link_click', { component: 'contacts_section', label, targetUrl: url });
        window.open(url, '_blank', 'noopener,noreferrer');
    };
    const handlePhoneClick = () => {
        trackEvent('link_click', { component: 'contacts_section', label: 'phone', targetUrl: `tel:${schoolData.contacts.phone}` });
    };

    const telegramUrl = useMemo(() => {
        const tgHandle = schoolData.contacts.telegram;
        if (!tgHandle || tgHandle === '#') return '#';
        const handle = tgHandle.replace(/^(https?:\/\/)?(t\.me\/)?(@)?/, '');
        return `https://t.me/${handle}`;
    }, [schoolData.contacts.telegram]);
    
    return (
         <div className="bg-[var(--card-bg-color)] rounded-2xl p-6 border border-[var(--border-color)]">
            <div className="space-y-4">
                 <div className="flex items-center p-3 bg-[var(--bg-color)] rounded-lg">
                    <LocationIcon />
                    <span className="ml-4 font-semibold text-[var(--text-color-secondary)]">{schoolData.address}</span>
                 </div>
                 <div className="grid grid-cols-2 gap-3">
                    <a href={`tel:${schoolData.contacts.phone.replace(/[^\d+]/g, '')}`} onClick={handlePhoneClick} className="flex flex-col items-center justify-center p-4 bg-[var(--bg-color)] rounded-lg group text-center hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors">
                        <PhoneContactIcon />
                        <span className="mt-2 text-sm font-semibold text-[var(--text-color-secondary)] group-hover:text-indigo-500">{schoolData.contacts.phone}</span>
                    </a>
                    <a href={schoolData.contacts.website} onClick={(e) => handleLinkClick(e, schoolData.contacts.website, 'website')} className="flex flex-col items-center justify-center p-4 bg-[var(--bg-color)] rounded-lg group text-center hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors">
                        <WebsiteIcon />
                        <span className="mt-2 text-sm font-semibold text-[var(--text-color-secondary)] group-hover:text-indigo-500">Перейти на сайт</span>
                    </a>
                </div>
            </div>
            <div className="mt-6 flex justify-center space-x-6">
                {schoolData.contacts.vk && schoolData.contacts.vk !== '#' && (
                    <a href={schoolData.contacts.vk} onClick={(e) => handleLinkClick(e, schoolData.contacts.vk, 'vk')} aria-label="VKontakte"><img src="https://upload.wikimedia.org/wikipedia/commons/f/f3/VK_Compact_Logo_%282021-present%29.svg" alt="VK" className="h-10 w-10 hover:opacity-90 transition-opacity" /></a>
                )}
                {schoolData.contacts.telegram && schoolData.contacts.telegram !== '#' && (
                    <a href={telegramUrl} onClick={(e) => handleLinkClick(e, telegramUrl, 'telegram')} aria-label="Telegram"><img src="https://upload.wikimedia.org/wikipedia/commons/8/83/Telegram_2019_Logo.svg" alt="Telegram" className="h-10 w-10 hover:opacity-90 transition-opacity" /></a>
                )}
            </div>
        </div>
    )
};


// --- View Components ---

const DetailsView = ({
    setAppState, schoolData, branchId, onAiAssistantClick, onRequestCallbackClick,
    onHowToFindClick, onOpenStories, stories, viewedStories, onSpecialistSelect,
    onEventBookingClick, onEventDetailsClick,
    scrollToSectionId, onDidScroll, onNavigateToBooking, onSectionLinkClick, theme, onToggleTheme, showAddress,
    devParams
}) => {
    const [specialists, setSpecialists] = useState<Specialist[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [prices, setPrices] = useState<Price[]>([]);
    const [promotions, setPromotions] = useState<Promotion[]>([]);
    const [branchReviews, setBranchReviews] = useState<Review[]>([]);
    const [faqs, setFaqs] = useState<Faq[]>([]);

    const [aboutLoading, setAboutLoading] = useState(true);
    const [eventsLoading, setEventsLoading] = useState(true);
    const [pricesLoading, setPricesLoading] = useState(true);
    const [promotionsLoading, setPromotionsLoading] = useState(true);
    const [textReviewsLoading, setTextReviewsLoading] = useState(true);
    const [faqsLoading, setFaqsLoading] = useState(true);
    const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

    const mainContentRef = useRef<HTMLDivElement>(null);

    const sortedPromotions = useMemo(() => {
        return [...promotions].sort((a, b) => (a.sortOrder || 99) - (b.sortOrder || 99));
    }, [promotions]);

    const sectionsForIndicator = useMemo(() => {
        return [
            { id: 'about', title: 'Тренеры' },
            { id: 'events', title: 'Мероприятия' },
            { id: 'pricing', title: 'Цены' },
            { id: 'promotions', title: 'Акции' },
            { id: 'reviews', title: 'Отзывы' },
            { id: 'faq', title: 'Вопросы' },
            { id: 'contacts', title: 'Контакты' }
        ];
    }, []);


    useEffect(() => {
        if (!devParams) return;

        const fetchData = async (endpoint: string, setDataCallbacks: Record<string, (data: any) => void>, setLoading: (loading: boolean) => void) => {
            setLoading(true);
            try {
                const body = {
                    type: devParams.idType,
                    id: parseInt(devParams.idValue, 10),
                };

                const response = await fetch(`https://n8n.detiai.space/webhook/${endpoint}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(body),
                });
                if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
                const data = await response.json();
                
                const processData = (items: any[]) => {
                    if (!Array.isArray(items)) return [];
                    
                    const validItems = items.filter(item => item && typeof item === 'object' && Object.keys(item).length > 0);
                    
                    if (validItems.length === 0) return [];

                    return validItems.map(item => {
                        const newItem: any = {};
                        for (const prop in item) {
                            let camelProp = prop.replace(/_([a-z])/g, g => g[1].toUpperCase());
                            if (prop === 'imageurl') {
                                camelProp = 'imageUrl';
                            }
                            if (prop === 'videourl') {
                                camelProp = 'videoUrl';
                            }
                            newItem[camelProp] = item[prop];
                        }
                        return newItem;
                    });
                };

                for (const key in setDataCallbacks) {
                     if (data[key]) {
                        setDataCallbacks[key](processData(data[key]));
                    } else {
                        const snakeKey = key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`);
                        if (data[snakeKey]) {
                            setDataCallbacks[key](processData(data[snakeKey]));
                        }
                    }
                }
            } catch (error) {
                console.error(`Failed to fetch from ${endpoint}:`, error);
                for (const key in setDataCallbacks) {
                   setDataCallbacks[key]([]);
                }
            } finally {
                setLoading(false);
            }
        };

        fetchData('card_branch_specialists', { specialists: setSpecialists }, setAboutLoading);
        fetchData('card_branch_events', { events: setEvents }, setEventsLoading);
        fetchData('card_branch_prices', { prices: setPrices }, setPricesLoading);
        fetchData('card_branch_promotions', { promotions: setPromotions }, setPromotionsLoading);
        fetchData('card_branch_reviews', { reviews: setBranchReviews }, setTextReviewsLoading);
        fetchData('card_branch_faqs', { faqs: setFaqs }, setFaqsLoading);

    }, [devParams]);

    useEffect(() => {
        if (scrollToSectionId && mainContentRef.current) {
            const sectionElement = document.getElementById(scrollToSectionId);
            if (sectionElement) {
                const headerOffset = 120; // height of sticky header + nav
                const elementPosition = sectionElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + mainContentRef.current.scrollTop - headerOffset;

                mainContentRef.current.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
            onDidScroll();
        }
    }, [scrollToSectionId, onDidScroll]);

    useEffect(() => {
        const handleScroll = () => {
            if (!mainContentRef.current) return;
            const scrollPosition = mainContentRef.current.scrollTop;
            const triggerOffset = 120; // A bit below the sticky header and nav

            const currentSection = [...sectionsForIndicator].reverse().find(section => {
                const element = document.getElementById(section.id);
                return element && element.offsetTop <= scrollPosition + triggerOffset;
            });
            
            if (currentSection) {
                setActiveSectionId(currentSection.id);
            } else if (scrollPosition < 200) {
                setActiveSectionId(sectionsForIndicator[0]?.id || null);
            }
        };

        const scroller = mainContentRef.current;
        if (!scroller) return;
        
        scroller.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Initial check

        return () => {
            scroller.removeEventListener('scroll', handleScroll);
        };
    }, [sectionsForIndicator]);

    return (
        <motion.div key="details" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-screen">
            <header className="flex-shrink-0 sticky top-0 z-30">
                <SharedHeader onBack={() => setAppState(AppState.MAIN_VIEW)} schoolData={schoolData} onOpenStories={onOpenStories} onHowToFindClick={() => onHowToFindClick(schoolData)} stories={stories} viewedStories={viewedStories} theme={theme} onToggleTheme={onToggleTheme} showAddress={showAddress} />
            </header>
            
            <ScrollProgressIndicator 
                sections={sectionsForIndicator} 
                activeSectionId={activeSectionId} 
                onSectionClick={onSectionLinkClick}
            />
        
            <main ref={mainContentRef} className="flex-grow overflow-y-auto pb-48 pt-16">
                 <div className="max-w-lg md:max-w-4xl mx-auto p-4 space-y-6">
                    <Section title="О школе">
                        <AboutContent schoolData={schoolData} />
                    </Section>
                    
                    <Section title="Наши тренеры" id="about">
                        <AboutBlock specialists={specialists} onSpecialistSelect={onSpecialistSelect} isLoading={aboutLoading} />
                    </Section>

                    <Section title="Мероприятия" id="events">
                        <EventsBlock events={events} onBookClick={onEventBookingClick} onDetailsClick={onEventDetailsClick} isLoading={eventsLoading} />
                    </Section>

                    <Section title="Цены и абонементы" id="pricing">
                        <PricingBlock prices={prices} isLoading={pricesLoading} />
                    </Section>

                    <Section title="Акции и скидки" id="promotions">
                        {promotionsLoading ? (
                            <div className="space-y-4">
                                <div className="bg-[var(--card-bg-color)] rounded-2xl p-6 border border-[var(--border-color)] text-center animate-pulse">
                                    <div className="inline-block bg-gray-200 dark:bg-gray-700 rounded-full h-12 w-12 mb-3"></div>
                                    <div className="h-6 w-1/2 bg-gray-200 dark:bg-gray-700 rounded-md mx-auto"></div>
                                    <div className="mt-2 h-4 w-full bg-gray-200 dark:bg-gray-700 rounded-md mx-auto"></div>
                                </div>
                            </div>
                        ) : sortedPromotions.length > 0 ? (
                            <div className="space-y-4">
                                {sortedPromotions.map((promo) => (
                                    <motion.div
                                        key={promo.id}
                                        whileHover={{ y: -5 }}
                                        className="bg-[var(--card-bg-color)] rounded-2xl p-6 border border-[var(--border-color)] text-center"
                                    >
                                        <div className="inline-block bg-indigo-100 dark:bg-indigo-900/30 rounded-full p-3 mb-3">
                                            <GiftIcon />
                                        </div>
                                        <h4 className="font-extrabold text-lg text-[var(--text-color-primary)]">{promo.title}</h4>
                                        <p className="text-sm text-[var(--text-color-secondary)] mt-1">{promo.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-center text-sm text-[var(--text-color-secondary)] py-4">Следите за нашими акциями! Скоро здесь появятся выгодные предложения.</p>
                        )}
                    </Section>

                    <Section title="Отзывы" id="reviews">
                        <ReviewsBlock branchReviews={branchReviews} isLoading={textReviewsLoading} />
                    </Section>

                    <Section title="Частые вопросы" id="faq">
                        <FaqBlock faqs={faqs} isLoading={faqsLoading} />
                    </Section>
                    
                    <Section title="Контакты" id="contacts">
                        <ContactsContent schoolData={schoolData} />
                    </Section>
                </div>
            </main>
            <footer className="fixed bottom-0 left-0 right-0 z-20 p-4 bg-gradient-to-t from-[var(--bg-color)] via-[var(--bg-color)]/90 to-transparent">
                <div className="w-full max-w-lg md:max-w-md mx-auto flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 mb-1">
                        {schoolData.contacts.aiChat !== false && (
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onAiAssistantClick(undefined, AppState.DETAILS_VIEW)} className="w-12 h-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-full flex items-center justify-center shadow-md border border-black/5 dark:border-white/10" aria-label="AI-ассистент">
                                <AiIcon className="text-[var(--text-color-primary)]" />
                            </motion.button>
                        )}
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onRequestCallbackClick(AppState.DETAILS_VIEW)} className="w-12 h-12 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-full flex items-center justify-center shadow-md border border-black/5 dark:border-white/10" aria-label="Оставить заявку">
                            <PhoneIconForFAB className="text-[var(--text-color-primary)]" />
                        </motion.button>
                    </div>
                    <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={onNavigateToBooking} className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg px-5 py-4 rounded-xl shadow-lg shadow-indigo-500/30">
                        Записаться на пробное
                    </motion.button>
                </div>
            </footer>
        </motion.div>
    );
};

type BookingFlowStep = 'country' | 'city' | 'branch' | 'groups';

const BookingView = ({ setAppState, schoolData, onSpecialistSelect, onBookingSuccess, onCloseBooking, selectedGroup, setSelectedGroup, onGroupDetailsClick, onOpenLegalInfo, onAiAssistantClick, onRequestCallbackClick, onHowToFindClick, onOpenStories, stories, viewedStories, branchId: initialBranchId, theme, onToggleTheme, onRequestOtherDateCallback, showAddress, devParams }) => {
    const [step, setStep] = useState<BookingFlowStep | null>(null);
    const [initialStep, setInitialStep] = useState<BookingFlowStep | null>(null);
    const [headerTitle, setHeaderTitle] = useState('Расписание');

    const [countries, setCountries] = useState<Country[]>([]);
    const [cities, setCities] = useState<City[]>([]);
    const [branches, setBranches] = useState<BranchSummary[]>([]);
    const [directions, setDirections] = useState<Direction[]>([]);

    const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
    const [selectedCity, setSelectedCity] = useState<City | null>(null);
    const [selectedBranch, setSelectedBranch] = useState<BranchSummary | null>(null);

    const [isLoading, setIsLoading] = useState(true);

    const fetchData = async (endpoint: string, body: object) => {
        setIsLoading(true);
        try {
            const response = await fetch(`https://n8n.detiai.space/webhook/${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            });
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const data = await response.json();
            return convertObjectKeysToCamelCase(data);
        } catch (error) {
            console.error(`Failed to fetch from ${endpoint}:`, error);
            return null;
        } finally {
            setIsLoading(false);
        }
    };
    
    useEffect(() => {
        const initializeFlow = async () => {
            if (!devParams) return;

            const { idType, idValue } = devParams;
            let startStep: BookingFlowStep | null = null;

            if (idType === 'orgId') {
                startStep = 'country';
                setHeaderTitle('Выберите страну');
                const data = await fetchData('card_org_country', { orgId: parseInt(idValue, 10) });
                if (data && data.data) {
                    const parsedCountries = data.data.filter((c: any) => c.id && c.name).map((c: any) => ({ ...c, id: parseInt(c.id, 10) }));
                    setCountries(parsedCountries);
                }
            } else if (idType === 'countryId') {
                startStep = 'city';
                setHeaderTitle('Выберите город');
                const data = await fetchData('card_country_cities', { countryId: parseInt(idValue, 10) });
                if (data && data.data) {
                    const parsedCities = data.data.filter((c: any) => c.id && c.name).map((c: any) => ({ ...c, id: parseInt(c.id, 10) }));
                    setCities(parsedCities);
                }
            } else if (idType === 'cityId') {
                startStep = 'branch';
                setHeaderTitle('Выберите филиал');
                const data = await fetchData('card_cities_branch', { cityId: parseInt(idValue, 10) });
                if (data && data.data) {
                    const parsedBranches = data.data.filter((b: any) => b.id && b.name).map((b: any) => ({
                        id: parseInt(b.id, 10),
                        name: b.name,
                        address: b.adress, // Mapping from 'adress'
                        district: b.district,
                        directions: b.directions,
                        findInfo: b.findInfo
                    }));
                    setBranches(parsedBranches);
                }
            } else { // default is branchId
                startStep = 'groups';
                setHeaderTitle('Расписание');
                const data = await fetchData('card_branch_group', { branchId: parseInt(idValue, 10) });
                if (data && data.groups) {
                     const validGroups = data.groups.filter((g: any) => g.id && g.name && g.directionName);
                     const derived = deriveDirectionsFromGroups(validGroups);
                     setDirections(derived);
                }
            }
            setStep(startStep);
            setInitialStep(startStep);
        };
        initializeFlow();
    }, [devParams]);

    const handleCountrySelect = async (country: Country) => {
        setSelectedCountry(country);
        setStep('city');
        setHeaderTitle('Выберите город');
        const data = await fetchData('card_country_cities', { countryId: country.id });
        if (data && data.data) {
            const parsedCities = data.data.filter((c: any) => c.id && c.name).map((c: any) => ({ ...c, id: parseInt(c.id, 10) }));
            setCities(parsedCities);
        }
    };

    const handleCitySelect = async (city: City) => {
        setSelectedCity(city);
        setStep('branch');
        setHeaderTitle('Выберите филиал');
        const data = await fetchData('card_cities_branch', { cityId: city.id });
        if (data && data.data) {
            const parsedBranches = data.data.filter((b: any) => b.id && b.name).map((b: any) => ({
                id: parseInt(b.id, 10),
                name: b.name,
                address: b.adress, // Mapping from 'adress'
                district: b.district,
                directions: b.directions,
                findInfo: b.findInfo
            }));
            setBranches(parsedBranches);
        }
    };

    const handleBranchSelect = async (branch: BranchSummary) => {
        setSelectedBranch(branch);
        setStep('groups');
        setHeaderTitle('Расписание');
        const data = await fetchData('card_branch_group', { branchId: branch.id });
        if (data && data.groups) {
            const validGroups = data.groups.filter((g: any) => g.id && g.name && g.directionName);
            const derived = deriveDirectionsFromGroups(validGroups);
            setDirections(derived);
        }
    };
    
    const handleBack = () => {
        if (step === 'groups') {
            setStep('branch');
            setHeaderTitle('Выберите филиал');
            setDirections([]);
            setSelectedBranch(null);
        } else if (step === 'branch') {
            setStep('city');
            setHeaderTitle('Выберите город');
            setBranches([]);
            setSelectedCity(null);
        } else if (step === 'city') {
            setStep('country');
            setHeaderTitle('Выберите страну');
            setCities([]);
            setSelectedCountry(null);
        }
    };

    const schoolDataForBooking = useMemo(() => {
        if (selectedBranch) {
            return {
                ...schoolData,
                name: `${schoolData.name} (${selectedBranch.name})`,
                address: selectedBranch.address,
                howToFind: selectedBranch.findInfo,
            };
        }
        return schoolData;
    }, [schoolData, selectedBranch]);

    const branchIdForBooking = useMemo(() => {
        if (devParams?.idType === 'branchId') {
            return devParams.idValue;
        }
        if (selectedBranch) {
            return String(selectedBranch.id);
        }
        return initialBranchId;
    }, [selectedBranch, initialBranchId, devParams]);


    if (selectedGroup) {
        return (
            <GroupBookingScreen
                group={selectedGroup}
                onBack={() => setSelectedGroup(null)}
                onSpecialistSelect={onSpecialistSelect}
                schoolData={schoolDataForBooking}
                onHowToFindClick={() => onHowToFindClick(schoolDataForBooking)}
                onBookingSuccess={onBookingSuccess}
                stories={stories}
                viewedStories={viewedStories}
                onOpenStories={onOpenStories}
                onAiAssistantClick={onAiAssistantClick}
                onRequestCallbackClick={onRequestCallbackClick}
                onRequestOtherDateCallback={onRequestOtherDateCallback}
                onOpenLegalInfo={onOpenLegalInfo}
                branchId={branchIdForBooking}
                theme={theme}
                onToggleTheme={onToggleTheme}
                showAddress={showAddress}
            />
        );
    }

    const renderStepContent = () => {
        if (isLoading) {
            return <div className="flex justify-center items-center h-64"><Spinner /></div>;
        }

        switch (step) {
            case 'country':
                return <SelectionList title="Страны" items={countries} onSelect={handleCountrySelect} notFoundMessage="Страны не найдены." />;
            case 'city':
                return <SelectionList title="Города" items={cities} onSelect={handleCitySelect} notFoundMessage="Города не найдены." />;
            case 'branch':
                 if (branches.length === 0) {
                     return <p className="text-center text-gray-500 py-10">Филиалы не найдены.</p>;
                 }
                 return (
                    <div className="space-y-3">
                        {branches.map(branch => (
                            <motion.button
                                key={branch.id}
                                onClick={() => handleBranchSelect(branch)}
                                whileHover={{ scale: 1.02, y: -2 }}
                                whileTap={{ scale: 0.98 }}
                                className="w-full text-left bg-[var(--card-bg-color)] p-4 rounded-xl border border-[var(--border-color)] hover:border-indigo-500 transition-all"
                            >
                                <p className="font-bold text-lg text-[var(--text-color-primary)]">{branch.name}</p>
                                <p className="text-sm text-[var(--text-color-secondary)] mt-1">{branch.address}</p>
                                <div className="mt-2 flex items-center flex-wrap gap-2 text-xs">
                                    {branch.district && <span className="bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full font-medium">{branch.district}</span>}
                                    {branch.directions && <span className="font-semibold text-indigo-500">{branch.directions}</span>}
                                </div>
                            </motion.button>
                        ))}
                    </div>
                );
            case 'groups':
                return (
                    <ScheduleBlock
                        directions={directions}
                        onSpecialistSelect={onSpecialistSelect}
                        onHowToFindClick={() => onHowToFindClick(schoolDataForBooking)}
                        onGroupSelect={setSelectedGroup}
                        onDetailsClick={onGroupDetailsClick}
                        isLoading={isLoading}
                    />
                );
            default:
                return null;
        }
    };
    
    const backAction = step === initialStep ? onCloseBooking : handleBack;
    
    return (
        <motion.div key="booking" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex flex-col h-screen">
            <header className="flex-shrink-0">
                <SharedHeader onBack={backAction} schoolData={schoolData} onOpenStories={onOpenStories} onHowToFindClick={() => onHowToFindClick(schoolDataForBooking)} stories={stories} viewedStories={viewedStories} title={headerTitle} theme={theme} onToggleTheme={onToggleTheme} showAddress={showAddress} />
            </header>
            <main className="flex-grow overflow-y-auto">
                 <div className="max-w-lg md:max-w-4xl mx-auto p-4 space-y-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            transition={{ duration: 0.2 }}
                        >
                           {renderStepContent()}
                        </motion.div>
                    </AnimatePresence>
                 </div>
            </main>
        </motion.div>
    );
};


const SelectionList = ({ items, onSelect, title, displayKey = 'name', notFoundMessage }) => {
    if (!items || items.length === 0) {
        return <p className="text-center text-gray-500 py-10">{notFoundMessage || 'Ничего не найдено.'}</p>
    }
    return (
        <div className="space-y-3">
            {items.map(item => (
                <motion.button
                    key={item.id}
                    onClick={() => onSelect(item)}
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full text-left bg-[var(--card-bg-color)] p-4 rounded-xl border border-[var(--border-color)] font-semibold text-[var(--text-color-primary)] hover:border-indigo-500 hover:text-indigo-500 transition-all flex items-center"
                >
                    {item.flagemoji && <span className="text-2xl mr-3">{item.flagemoji}</span>}
                    <span className="flex-grow">{item[displayKey] || item.name}</span>
                </motion.button>
            ))}
        </div>
    )
};


const AiChatView = ({ onBack, schoolData, onAiBooking, initialMessage, onOpenStories, onHowToFindClick, theme, onToggleTheme, showAddress }) => {
    const [directionsForAi, setDirectionsForAi] = useState<Direction[]>([]);
    
    useEffect(() => {
        const fetchAllGroupsForAi = async () => {
            // A simplified fetch for AI context, might need adjustment based on final logic
            const response = await fetch('https://n8n.detiai.space/webhook/card_branch_group', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ branchId: 208 }), // Using a default branch, might need a better strategy
            });
            if (response.ok) {
                const data = await response.json();
                const formattedGroups = convertObjectKeysToCamelCase(data.groups || []);
                setDirectionsForAi(deriveDirectionsFromGroups(formattedGroups));
            }
        };
        fetchAllGroupsForAi();
    }, []);
    
    return (
        <motion.div
            key="ai-chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[var(--bg-color)] z-20 flex flex-col h-full"
        >
            <header className="flex-shrink-0">
                <SharedHeader onBack={onBack} title="AI-ассистент" schoolData={schoolData} stories={stories} viewedStories={new Set()} onOpenStories={onOpenStories} onHowToFindClick={() => onHowToFindClick(schoolData)} theme={theme} onToggleTheme={onToggleTheme} showAddress={showAddress} />
            </header>
            <main className="flex-grow overflow-hidden">
                <AiChatOverlay
                    onClose={onBack}
                    onAiBooking={onAiBooking}
                    initialMessage={initialMessage}
                    directions={directionsForAi}
                />
            </main>
        </motion.div>
    );
};

const convertObjectKeysToCamelCase = (obj: any): any => {
    if (Array.isArray(obj)) {
        return obj.map(v => convertObjectKeysToCamelCase(v));
    } else if (obj !== null && obj.constructor === Object) {
        return Object.keys(obj).reduce((result, key) => {
            const camelKey = key.replace(/_([a-z])/g, g => g[1].toUpperCase());
            result[camelKey] = convertObjectKeysToCamelCase(obj[key]);
            return result;
        }, {} as any);
    }
    return obj;
};

const deriveDirectionsFromGroups = (groups: Group[]): Direction[] => {
    if (!groups) return [];
    
    const directionsMap = new Map<string, Group[]>();
    
    groups.forEach(group => {
      const dirName = group.directionName;
      if (!directionsMap.has(dirName)) {
        directionsMap.set(dirName, []);
      }
      directionsMap.get(dirName)?.push(group);
    });

    return Array.from(directionsMap.entries()).map(([name, groupsArr], index) => ({
      id: index + 1,
      name,
      groups: groupsArr,
      description: '',
      imageUrl: '',
      tags: [],
    }));
};

// --- Main App ---
const App: React.FC = () => {
  const [showDevMenu, setShowDevMenu] = useState(true);
  const [devParams, setDevParams] = useState<{ idType: 'branchId' | 'cityId' | 'countryId' | 'orgId', idValue: string } | null>(null);

  const [appState, setAppState] = useState<AppState>(AppState.SCHOOL_SPLASH);
  const [schoolData, setSchoolData] = useState<SchoolData>(defaultSchoolData);
  const [branchId, setBranchId] = useState<string>('');
  const [returnToState, setReturnToState] = useState<AppState | null>(null);
  const [aiInitialMessage, setAiInitialMessage] = useState<string | null>(null);
  const [selectedSpecialist, setSelectedSpecialist] = useState<Specialist | null>(null);
  const [selectedEventTitle, setSelectedEventTitle] = useState<string | null>(null);
  const [selectedGroupForCallback, setSelectedGroupForCallback] = useState<Group | null>(null);
  const [isRequestCallbackModalOpen, setIsRequestCallbackModalOpen] = useState(false);
  const [showExitIntentModal, setShowExitIntentModal] = useState<boolean>(false);
  const [selectedGroupForBooking, setSelectedGroupForBooking] = useState<Group | null>(null);
  const [selectedGroupForDetails, setSelectedGroupForDetails] = useState<Group | null>(null);
  const [selectedEventForDetails, setSelectedEventForDetails] = useState<Event | null>(null);
  const [viewedStories, setViewedStories] = useState<Set<number>>(new Set());
  const [viewingStory, setViewingStory] = useState<Story | null>(null);
  const [dataForHowToFindModal, setDataForHowToFindModal] = useState<Partial<SchoolData> | null>(null);
  const [isLegalInfoModalOpen, setLegalInfoModalOpen] = useState<boolean>(false);
  const [scrollToSectionId, setScrollToSectionId] = useState<string | null>(null);

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
        const storedPrefs = window.localStorage.getItem('theme');
        if (storedPrefs === 'light' || storedPrefs === 'dark') {
            return storedPrefs;
        }
        const userMedia = window.matchMedia('(prefers-color-scheme: dark)');
        if (userMedia.matches) {
            return 'dark';
        }
    }
    return 'light';
  });

  const handleDevMenuSubmit = (idType: 'branchId' | 'cityId' | 'countryId' | 'orgId', idValue: string) => {
      setDevParams({ idType, idValue });
      setShowDevMenu(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const idTypes: Array<{ type: 'branchId' | 'cityId' | 'countryId' | 'orgId', value: string | null }> = [
        { type: 'branchId', value: params.get('branchId') },
        { type: 'cityId', value: params.get('cityId') },
        { type: 'countryId', value: params.get('countryId') },
        { type: 'orgId', value: params.get('orgId') }
    ];

    const foundParam = idTypes.find(param => param.value !== null);

    if (foundParam && foundParam.value) {
        handleDevMenuSubmit(foundParam.type, foundParam.value);
    }
  }, []);

  const handleToggleTheme = () => {
      setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };
  
  const exitIntentShown = useRef(false);
  
  // Init analytics
  useEffect(() => {
    initAnalytics();
  }, []);

  // Analytics: Page Views
  useEffect(() => {
    let pageName = '';
    switch(appState) {
        case AppState.MAIN_VIEW: pageName = 'main'; break;
        case AppState.DETAILS_VIEW: pageName = 'details'; break;
        case AppState.BOOKING_VIEW: pageName = 'booking'; break;
        case AppState.AI_CHAT_VIEW: pageName = 'ai_chat'; break;
        case AppState.REQUEST_CALLBACK_VIEW: pageName = 'request_callback'; break;
        default: break;
    }
    if (pageName) {
        trackEvent('page_view', { page: pageName });
    }
  }, [appState]);

  // Dynamic Data Loading
  useEffect(() => {
    const fetchBranchData = async () => {
      if (!devParams) return; // Wait for dev menu submission

      try {
        const { idType, idValue } = devParams;
        
        let payload: object;
        let idFromUrlForState: string | null = null;

        if (idType === 'branchId') {
            payload = { type: 'branch', branchId: parseInt(idValue, 10) };
            idFromUrlForState = idValue;
        } else if (idType === 'cityId') {
            payload = { type: 'city', cityId: parseInt(idValue, 10) };
        } else if (idType === 'countryId') {
            payload = { type: 'country', countryId: parseInt(idValue, 10) };
        } else if (idType === 'orgId') {
            payload = { type: 'org', orgId: parseInt(idValue, 10) };
        } else {
            // This is a fallback, should not be reached
            console.warn("Invalid ID type from dev menu, using default branchId 208.");
            idFromUrlForState = '208';
            payload = { type: 'branch', branchId: parseInt(idFromUrlForState, 10) };
        }

        const response = await fetch('https://n8n.detiai.space/webhook/card_branch', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        const camelCaseData = convertObjectKeysToCamelCase(data);

        // If branchId was not in the URL, we expect it from the API response to make other features work.
        const effectiveBranchId = idFromUrlForState || camelCaseData.branchId?.toString();
        
        if (effectiveBranchId) {
            setBranchId(effectiveBranchId);
        } else {
            console.error("Could not determine branchId. Using default '208'. Subsequent data fetches might be incorrect.");
            setBranchId('208');
        }

        const formattedData: SchoolData = {
            name: camelCaseData.name,
            subtitle: camelCaseData.subtitle,
            logoUrl: camelCaseData.logoUrl,
            address: camelCaseData.address,
            howToFind: camelCaseData.howToFind,
            coverImageLowQualityUrl: camelCaseData.coverImageLowQualityUrl,
            coverImageHighQualityUrl: camelCaseData.coverImageHighQualityUrl,
            about: camelCaseData.about, 
            contacts: {
                phone: camelCaseData.contacts?.phone,
                website: camelCaseData.contacts?.website,
                vk: camelCaseData.contacts?.vk,
                telegram: camelCaseData.contacts?.telegram,
                whatsapp: camelCaseData.contacts?.whatsapp,
                legalName: camelCaseData.contacts?.legalName,
                brandName: camelCaseData.contacts?.brandName,
                inn: camelCaseData.contacts?.inn,
                ogrn: camelCaseData.contacts?.ogrn,
                addressText: camelCaseData.contacts?.addressText,
                dpoEmail: camelCaseData.contacts?.dpoEmail,
                aiChat: camelCaseData.contacts?.aiChat,
            },
        };
        
        setSchoolData(formattedData);
      } catch (error)
        {
        console.error("Failed to fetch branch data:", error);
      }
    };
    
    fetchBranchData();
  }, [devParams]);
  
  // Theme management Effect
  useEffect(() => {
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  // Exit-Intent Effect for Main View
  useEffect(() => {
    if (appState !== AppState.MAIN_VIEW) return;
    const handleMouseOut = (e: MouseEvent) => {
        if (window.innerWidth < 768) return;
        if (e.clientY <= 0 && !exitIntentShown.current) {
            setShowExitIntentModal(true);
            exitIntentShown.current = true;
        }
    };
    document.documentElement.addEventListener('mouseout', handleMouseOut);
    return () => document.documentElement.removeEventListener('mouseout', handleMouseOut);
  }, [appState]);

  // Splash Screen Transitions
  useEffect(() => {
    if (appState === AppState.SCHOOL_SPLASH && !showDevMenu) {
      const appTransitionTimer = setTimeout(() => setAppState(AppState.MAIN_VIEW), 2500);
      return () => clearTimeout(appTransitionTimer);
    }
  }, [appState, showDevMenu]);
  
  // Scroll Lock Management
  const shouldLockScroll = selectedSpecialist || showExitIntentModal || viewingStory || selectedGroupForDetails || selectedEventForDetails || isLegalInfoModalOpen || isRequestCallbackModalOpen || dataForHowToFindModal;
  useEffect(() => {
    document.body.style.overflow = shouldLockScroll ? 'hidden' : 'auto';
  }, [shouldLockScroll]);

  // --- Data Derivation ---
  
  // Event Handlers
  const handleNavigateToBooking = async () => {
    trackEvent('button_click', { component: 'cta_button', label: 'Записаться на пробное' });
    setAppState(AppState.BOOKING_VIEW);
  };
  
  const handleAiAssistantClick = async (initialMessage?: string, returnTo?: AppState) => {
    trackEvent('button_click', { component: 'fab_button', label: 'ai_assistant' });
    if (typeof initialMessage === 'string') setAiInitialMessage(initialMessage);
    if (returnTo) setReturnToState(returnTo);
    setAppState(AppState.AI_CHAT_VIEW);
  };

  const handleRequestCallbackClick = (returnTo?: AppState) => {
      trackEvent('button_click', { component: 'fab_button', label: 'request_callback' });
      setShowExitIntentModal(false);
      if (returnTo) setReturnToState(returnTo);
      setAppState(AppState.REQUEST_CALLBACK_VIEW);
  };

  const handleCloseRequestCallback = () => {
    setAppState(returnToState || AppState.MAIN_VIEW);
    setSelectedEventTitle(null);
    setSelectedGroupForCallback(null);
    setReturnToState(null);
  };

  const handleEventBookingClick = (eventTitle: string) => {
    trackEvent('button_click', { component: 'event_card', label: 'Оставить заявку', eventTitle });
    setSelectedEventForDetails(null);
    setReturnToState(AppState.DETAILS_VIEW);
    setScrollToSectionId('events');
    setSelectedEventTitle(eventTitle);
    setAppState(AppState.REQUEST_CALLBACK_VIEW);
  };
  const handleEventDetailsClick = (event: Event) => {
    trackEvent('button_click', { component: 'event_card', label: 'Подробнее', eventTitle: event.title });
    setSelectedEventForDetails(event);
  };
  const handleRequestOtherDateCallback = (group: Group) => {
    trackEvent('button_click', { component: 'group_booking', label: 'request_other_date', groupName: group.name });
    setSelectedGroupForCallback(group);
    setReturnToState(AppState.BOOKING_VIEW);
    setAppState(AppState.REQUEST_CALLBACK_VIEW);
  };
  const handleSpecialistSelect = (specialist: Specialist) => setSelectedSpecialist(specialist);
  const handleGroupDetailsClick = (group: Group) => {
    trackEvent('button_click', { component: 'group_card', label: 'Подробнее', groupName: group.name });
    setSelectedGroupForDetails(group);
  };
  const handleHowToFindClick = (data: Partial<SchoolData> = schoolData) => {
    trackEvent('button_click', { component: 'header_icon', label: 'how_to_find' });
    setDataForHowToFindModal(data);
};
  const handleOpenLegalInfo = () => setLegalInfoModalOpen(true);
  const handleStoryView = (storyId: number) => {
    trackEvent('story_view', { storyId });
    setViewedStories(prev => new Set(prev).add(storyId));
  };
  const handleOpenStories = () => {
    trackEvent('button_click', { component: 'header_logo', label: 'open_stories' });
    setViewingStory(stories[0]);
  };

  const handleAiBooking = (aiDetails: { groupName?: string }) => {
    // This flow might need re-evaluation with the new orgId booking flow
    setAppState(AppState.BOOKING_VIEW);
  };
  
  const handleBookingSuccess = () => {
    setSelectedGroupForBooking(null);
    setAppState(AppState.MAIN_VIEW);
  };

  const handleCloseBooking = () => {
    setSelectedGroupForBooking(null);
    setAppState(AppState.MAIN_VIEW);
  };

  const showAddress = useMemo(() => devParams?.idType === 'branchId', [devParams]);
  
  const viewCommonProps = {
    setAppState,
    schoolData,
    branchId,
    onAiAssistantClick: handleAiAssistantClick,
    onRequestCallbackClick: handleRequestCallbackClick,
    onHowToFindClick: handleHowToFindClick,
    onOpenStories: handleOpenStories,
    stories: stories,
    viewedStories: viewedStories,
    theme,
    onToggleTheme: handleToggleTheme,
    showAddress,
  };

  const commonBackHandler = () => {
    setAppState(returnToState || AppState.MAIN_VIEW);
    setReturnToState(null);
    setAiInitialMessage(null);
    setSelectedEventTitle(null);
  };

  const renderView = () => {
    switch (appState) {
        case AppState.REQUEST_CALLBACK_VIEW:
            return (
                <RequestCallbackModal
                    onClose={handleCloseRequestCallback}
                    schoolData={schoolData}
                    eventTitle={selectedEventTitle}
                    groupForCallback={selectedGroupForCallback}
                    branchId={branchId}
                    onOpenLegalInfo={handleOpenLegalInfo}
                />
            );
        case AppState.BOOKING_VIEW:
            return <BookingView 
                {...viewCommonProps}
                onSpecialistSelect={handleSpecialistSelect}
                onBookingSuccess={handleBookingSuccess}
                onCloseBooking={handleCloseBooking}
                selectedGroup={selectedGroupForBooking}
                setSelectedGroup={setSelectedGroupForBooking}
                onGroupDetailsClick={handleGroupDetailsClick}
                onOpenLegalInfo={handleOpenLegalInfo}
                onRequestOtherDateCallback={handleRequestOtherDateCallback}
                devParams={devParams}
            />;
        case AppState.DETAILS_VIEW:
            return <DetailsView 
                {...viewCommonProps}
                onSpecialistSelect={handleSpecialistSelect}
                onEventBookingClick={handleEventBookingClick}
                onEventDetailsClick={handleEventDetailsClick}
                scrollToSectionId={scrollToSectionId}
                onDidScroll={() => setScrollToSectionId(null)}
                onNavigateToBooking={handleNavigateToBooking}
                onSectionLinkClick={setScrollToSectionId}
                devParams={devParams}
            />;
        case AppState.AI_CHAT_VIEW:
            return <AiChatView
                {...viewCommonProps}
                onBack={commonBackHandler}
                onAiBooking={handleAiBooking}
                initialMessage={aiInitialMessage}
            />;
        case AppState.MAIN_VIEW:
            return <MainView 
                {...viewCommonProps}
                onGoToDetails={() => {
                    trackEvent('button_click', { component: 'main_view_button', label: 'Подробнее о школе' });
                    setAppState(AppState.DETAILS_VIEW);
                }}
                onNavigateToBooking={handleNavigateToBooking}
            />;
        default: return null;
    }
  };

  return (
    <div>
        <AnimatePresence>
            {showDevMenu && <DevMenu onSubmit={handleDevMenuSubmit} />}
        </AnimatePresence>

        <AnimatePresence>
            {appState === AppState.SCHOOL_SPLASH && <SplashSchool key="school" schoolData={schoolData} />}
        </AnimatePresence>
        
        <AnimatePresence mode="wait">
            {appState !== AppState.SCHOOL_SPLASH && renderView()}
        </AnimatePresence>
      
        <AnimatePresence>
            {isLegalInfoModalOpen && <LegalInfoModal contacts={schoolData.contacts} onClose={() => setLegalInfoModalOpen(false)} />}
            {selectedEventForDetails && (
                <EventDetailsModal
                    event={selectedEventForDetails}
                    onClose={() => setSelectedEventForDetails(null)}
                    onBook={handleEventBookingClick}
                />
            )}
            {selectedGroupForDetails && (
                <GroupDetailsModal
                    group={selectedGroupForDetails}
                    onClose={() => setSelectedGroupForDetails(null)}
                    onBook={(group) => {
                        setSelectedGroupForDetails(null);
                        handleNavigateToBooking().then(() => {
                            setSelectedGroupForBooking(group);
                        });
                    }}
                    onSpecialistSelect={handleSpecialistSelect}
                    branchId={branchId}
                />
            )}
            {viewingStory && (
                <StoryViewer
                    stories={stories}
                    initialStoryId={viewingStory.id}
                    onClose={() => setViewingStory(null)}
                    onStoryView={handleStoryView}
                    onTriggerSelfBook={() => { setViewingStory(null); handleNavigateToBooking(); }}
                    onTriggerAiAssistant={() => { setViewingStory(null); handleAiAssistantClick(); }}
                    onTriggerRequestCallback={() => { setViewingStory(null); handleRequestCallbackClick(); }}
                    onTriggerEventBooking={(eventTitle: string) => { setViewingStory(null); handleEventBookingClick(eventTitle); }}
                />
            )}
            {dataForHowToFindModal && <HowToFindModal schoolData={dataForHowToFindModal as SchoolData} onClose={() => setDataForHowToFindModal(null)} />}
            {selectedSpecialist && <SpecialistModal specialist={selectedSpecialist} onClose={() => setSelectedSpecialist(null)} />}
            {showExitIntentModal && <ExitIntentModal onClose={() => setShowExitIntentModal(false)} onAction={() => handleRequestCallbackClick()} />}
        </AnimatePresence>
    </div>
  );
};


const MainView = ({ setAppState, schoolData, onAiAssistantClick, onRequestCallbackClick, onOpenStories, onHowToFindClick, onGoToDetails, stories, viewedStories, onNavigateToBooking, showAddress }) => {
    const [isHighResLoaded, setIsHighResLoaded] = useState(false);
    const detiAiLogoUrl = "https://static.tildacdn.com/tild3838-3134-4465-b232-636539363164/logo_detiai_long_whi.svg";
    const detiAiTextColorClass = 'text-white/70';

    const storiesWithViewedState = useMemo(() => stories.map(s => ({
        ...s,
        viewed: viewedStories.has(s.id)
    })), [stories, viewedStories]);
    
    const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, url: string) => {
        event.preventDefault();
        trackEvent('link_click', { component: 'footer_logo', label: 'deti_ai', targetUrl: url });
        window.open(url, '_blank', 'noopener,noreferrer');
    };

    return (
        <motion.div key="main" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-screen w-full flex flex-col items-center justify-center overflow-hidden">
            <FloatingHeader
                schoolData={schoolData}
                stories={storiesWithViewedState}
                onLogoClick={onOpenStories}
                onGoToDetails={onGoToDetails}
                onHowToFindClick={() => onHowToFindClick(schoolData)}
                isInverted={false}
                showAddress={showAddress}
            />
            <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${schoolData.coverImageLowQualityUrl})` }} />
            <img
                src={schoolData.coverImageHighQualityUrl}
                alt=""
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${isHighResLoaded ? 'opacity-100' : 'opacity-0'}`}
                onLoad={() => setIsHighResLoaded(true)}
                style={{ display: isHighResLoaded ? 'block' : 'none' }}
            />
            <div className="absolute inset-0 bg-black/40" />
            <div className="fixed bottom-0 left-0 right-0 z-30 p-4">
                <div className="w-full max-w-lg md:max-w-md mx-auto bg-transparent flex flex-col items-center gap-3">
                    <div className="flex items-center gap-2 mb-1">
                        {schoolData.contacts.aiChat !== false && (
                            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onAiAssistantClick()} className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center shadow-md border border-white/20" aria-label="AI-ассистент"><AiIcon className="text-white" /></motion.button>
                        )}
                        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => onRequestCallbackClick()} className="w-12 h-12 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center shadow-md border border-white/20" aria-label="Оставить заявку"><PhoneIconForFAB className="text-white" /></motion.button>
                    </div>
                    <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }} onClick={onNavigateToBooking} className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold text-lg px-5 py-4 rounded-xl shadow-lg shadow-indigo-500/30">Записаться на пробное</motion.button>
                    <motion.button whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }} whileTap={{ scale: 0.98, backgroundColor: 'rgba(255, 255, 255, 0.2)' }} onClick={onGoToDetails} className="w-full text-center bg-transparent border-2 border-dashed border-white/50 text-white font-bold text-base px-5 py-3 rounded-xl transition-colors">Подробнее о школе</motion.button>
                </div>
                 <div className="w-full max-w-lg md:max-w-md mx-auto text-center mt-4">
                     <a 
                      href="https://detiai.ru"
                      onClick={(e) => handleLinkClick(e, 'https://detiai.ru')}
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center justify-center opacity-70 hover:opacity-100 transition-opacity"
                      aria-label="Перейти на сайт DETI AI"
                    >
                      <span className={`text-xs ${detiAiTextColorClass} mr-1.5`}>Работает на</span>
                      <img 
                        src={detiAiLogoUrl}
                        alt="Логотип DETI AI" 
                        className="h-3"
                      />
                    </a>
                 </div>
            </div>
        </motion.div>
    );
};

const SharedHeader = ({ onBack, schoolData, onOpenStories, onHowToFindClick, stories, viewedStories, title = null, subtitle = null, theme, onToggleTheme, showAddress }) => {
    return (
        <div className="bg-[var(--card-bg-color)]/80 backdrop-blur-lg border-b border-[var(--border-color)]">
             <div className="max-w-lg md:max-w-4xl mx-auto flex items-center justify-between p-2.5 h-16">
                <div className="w-12 flex justify-start">
                    <button onClick={onBack} className="p-2"><BackIcon /></button>
                </div>
                
                <div className="flex-grow text-center px-2 overflow-hidden">
                    {title ? (
                        <div>
                           <h1 className="text-base font-bold text-[var(--text-color-primary)] truncate leading-tight">{title}</h1>
                           {subtitle && <p className="text-xs text-[var(--text-color-secondary)] truncate leading-tight">{subtitle}</p>}
                        </div>
                    ) : (
                        <div className="flex items-center justify-start gap-3">
                            <div
                                className="relative w-10 h-10 flex-shrink-0"
                                aria-label="Логотип школы"
                            >
                                <div className={`w-full h-full p-0.5 rounded-full transition-all duration-300 bg-gray-300 dark:bg-gray-600`}>
                                  <div className="p-0.5 rounded-full w-full h-full bg-[var(--card-bg-color)]">
                                    <img src={schoolData.logoUrl} alt="Логотип школы" className="w-full h-full object-cover rounded-full"/>
                                  </div>
                                </div>
                            </div>
                            <div className="text-left hidden sm:block overflow-hidden">
                                <h2 className="text-sm font-bold leading-tight truncate">{schoolData.name}</h2>
                                {showAddress && <p className="text-xs text-[var(--text-color-secondary)] leading-tight truncate">{schoolData.address}</p>}
                            </div>
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-end gap-1">
                    {!title && showAddress && (
                         <button onClick={onHowToFindClick} className="p-2 text-[var(--text-color-secondary)] hover:text-indigo-500 transition-colors">
                            <LocationIcon className="w-6 h-6" />
                        </button>
                    )}
                    <ThemeSwitcher theme={theme} onToggle={onToggleTheme} />
                </div>
            </div>
        </div>
    );
};


const GroupBookingScreen: React.FC<{
    group: Group;
    onBack: () => void;
    onSpecialistSelect: (specialist: Specialist) => void;
    schoolData: SchoolData;
    onHowToFindClick: () => void;
    onBookingSuccess: () => void;
    stories: Story[];
    viewedStories: Set<number>;
    onOpenStories: () => void;
    onAiAssistantClick: (initialMessage?: string, returnTo?: AppState) => void;
    onRequestCallbackClick: (returnTo?: AppState) => void;
    onRequestOtherDateCallback: (group: Group) => void;
    onOpenLegalInfo: () => void;
    branchId: string;
    theme: 'light' | 'dark';
    onToggleTheme: () => void;
    showAddress: boolean;
}> = ({ group, onBack, schoolData, onSpecialistSelect, onHowToFindClick, onBookingSuccess, stories, viewedStories, onOpenStories, onAiAssistantClick, onRequestCallbackClick, onRequestOtherDateCallback, onOpenLegalInfo, branchId, theme, onToggleTheme, showAddress }) => {
    
    const WEEK_DAY_MAP: { [key: string]: number } = { 'Вс': 0, 'Пн': 1, 'Вт': 2, 'Ср': 3, 'Чт': 4, 'Пт': 5, 'Сб': 6 };
    const WEEK_DAY_NAMES_SHORT = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];
    const MONTH_NAMES_SHORT_GENITIVE = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
    
    const generateUpcomingDates = (group: Group, lookaheadDays: number): Date[] => {
        const dates: Date[] = [];
        if (!group.schedule) return dates;

        const scheduleDays = Object.keys(group.schedule).map(day => WEEK_DAY_MAP[day]);
        const now = new Date();
        const unavailableSet = new Set(group.unavailableDates || []);

        for (let i = 0; i < lookaheadDays; i++) {
            const currentDate = new Date();
            currentDate.setDate(currentDate.getDate() + i);
            const dayOfWeek = currentDate.getDay();

            const year = currentDate.getFullYear();
            const month = String(currentDate.getMonth() + 1).padStart(2, '0');
            const day = String(currentDate.getDate()).padStart(2, '0');
            const dateString = `${year}-${month}-${day}`;
            
            if (scheduleDays.includes(dayOfWeek) && !unavailableSet.has(dateString)) {
                const dayKey = Object.keys(WEEK_DAY_MAP).find(key => WEEK_DAY_MAP[key] === dayOfWeek);
                if (dayKey && group.schedule[dayKey]) {
                    const [hours, minutes] = group.schedule[dayKey].split(':').map(Number);
                    const potentialDate = new Date(currentDate);
                    potentialDate.setHours(hours, minutes, 0, 0);

                    if (potentialDate > now) {
                        dates.push(potentialDate);
                    }
                }
            }
        }
        return dates;
    };
    
    const formatDate = (date: Date): string => {
        const dayOfWeek = WEEK_DAY_NAMES_SHORT[date.getDay()];
        const dayOfMonth = date.getDate();
        const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        return `${dayOfWeek}, ${dayOfMonth} ${MONTH_NAMES_SHORT_GENITIVE[date.getMonth()]}, ${time}`;
    };

    const formatDateShort = (date: Date): string => {
        const dayOfWeek = WEEK_DAY_NAMES_SHORT[date.getDay()];
        const dayOfMonth = date.getDate();
        const month = MONTH_NAMES_SHORT_GENITIVE[date.getMonth()];
        const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
        return `${dayOfWeek}, ${dayOfMonth} ${month}, ${time}`;
    };

    const [view, setView] = useState<'datePicker' | 'bookingForm'>(group.status === GroupStatus.OPEN ? 'datePicker' : 'bookingForm');
    const [selectedDate, setSelectedDate] = useState<Date | null>(group.status !== GroupStatus.OPEN ? new Date() : null);
    const [showOtherDates, setShowOtherDates] = useState(false);

    const upcomingDates = useMemo(() => generateUpcomingDates(group, 60), [group]);
    const recommendedDate = upcomingDates[0];
    const otherDates = upcomingDates.slice(1, 9);
    
    const scheduleText = useMemo(() => group.schedule ? Object.entries(group.schedule).map(([day, time]) => `${day} ${time}`).join(' | ') : 'Расписание уточняется', [group.schedule]);


    useEffect(() => {
      if (group.status === GroupStatus.OPEN && upcomingDates.length === 0) {
        setView('bookingForm');
      }
    }, [group.status, upcomingDates]);

    const handleSelectDate = (date: Date) => {
        setSelectedDate(date);
        setView('bookingForm');
    };
    
    const handleRequestOtherDate = () => {
        onRequestOtherDateCallback(group);
    };


    const handleFormSuccess = () => {
        onBookingSuccess();
    };

    const handleCancelForm = () => {
        if (group.status === GroupStatus.OPEN) {
            setView('datePicker');
            setSelectedDate(null);
        } else {
            onBack();
        }
    };
    
    const handleHeaderBack = () => {
        if (view === 'bookingForm' && group.status === GroupStatus.OPEN && upcomingDates.length > 0) {
            handleCancelForm();
        } else {
            onBack();
        }
    };

    return (
        <motion.div
            key="group-booking"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-[var(--bg-color)] z-20 flex flex-col h-screen"
        >
            <header className="flex-shrink-0">
                <SharedHeader onBack={handleHeaderBack} title={group.name} subtitle={scheduleText} stories={stories} viewedStories={viewedStories} onOpenStories={onOpenStories} onHowToFindClick={onHowToFindClick} schoolData={schoolData} theme={theme} onToggleTheme={onToggleTheme} showAddress={showAddress}/>
            </header>
            <main className="flex-grow overflow-y-auto p-4">
                 <div className="max-w-lg md:max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        {view === 'datePicker' && (
                             <motion.div
                                key="datePicker"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="bg-[var(--card-bg-color)] p-5 rounded-2xl border border-[var(--border-color)]"
                             >
                                <h4 className="font-bold text-center text-[var(--text-color-primary)] mb-4">Выберите дату пробного занятия</h4>
                                {recommendedDate ? (
                                    <div className="space-y-3">
                                        <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} onClick={() => handleSelectDate(recommendedDate)} className="w-full text-left bg-gradient-to-br from-green-500 to-emerald-600 text-white p-4 rounded-xl shadow-lg shadow-green-500/30">
                                            <span className="text-xs font-semibold opacity-80">Ближайшая дата</span>
                                            <p className="font-bold text-lg">{formatDate(recommendedDate)}</p>
                                        </motion.button>
                                        
                                        <AnimatePresence>
                                            {otherDates.length > 0 && (
                                                <motion.div>
                                                    <button onClick={() => setShowOtherDates(!showOtherDates)} className="w-full text-center text-sm font-semibold text-[var(--accent-color-strong)] p-2">{showOtherDates ? 'Скрыть другие даты' : 'Показать другие даты'}</button>
                                                    {showOtherDates && (
                                                        <motion.div
                                                            initial={{ opacity: 0, height: 0 }}
                                                            animate={{ opacity: 1, height: 'auto' }}
                                                            exit={{ opacity: 0, height: 0 }}
                                                            className="grid grid-cols-2 gap-2 mt-2"
                                                        >
                                                            {otherDates.map(date => (
                                                                <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} key={date.toISOString()} onClick={() => handleSelectDate(date)} className="bg-gray-100 dark:bg-gray-700/50 p-3 rounded-lg text-sm font-semibold text-gray-700 dark:text-gray-300">
                                                                    {formatDateShort(date)}
                                                                </motion.button>
                                                            ))}
                                                        </motion.div>
                                                    )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                        
                                        <button onClick={handleRequestOtherDate} className="w-full text-center text-sm font-semibold text-gray-500 p-2 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors">Не подходит? Поможем подобрать</button>
                                    </div>
                                ) : (
                                    <div className="text-center p-4">
                                        <p className="text-[var(--text-color-secondary)]">Свободных дат для записи нет.</p>
                                        <button onClick={handleRequestOtherDate} className="mt-4 w-full text-center text-sm font-semibold text-[var(--accent-color-strong)] p-3 border-2 border-dashed border-[var(--accent-border-subtle)] rounded-lg hover:bg-[var(--accent-bg-very-subtle)]/50 transition-colors">Оставить заявку на подбор</button>
                                    </div>
                                )}
                            </motion.div>
                        )}
                        {view === 'bookingForm' && (
                             <motion.div
                                key="bookingForm"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.3 }}
                                className="bg-[var(--card-bg-color)] rounded-2xl border border-[var(--border-color)]"
                             >
                                <InlineBookingForm
                                    details={{
                                        groupName: group.name,
                                        groupAge: group.age,
                                        groupSchedule: group.schedule,
                                        directionName: group.directionName,
                                        trialDate: selectedDate || undefined,
                                        groupStatus: group.status,
                                    }}
                                    group={group}
                                    schoolData={schoolData}
                                    onSuccess={handleFormSuccess}
                                    onCancel={handleCancelForm}
                                    onHowToFindClick={onHowToFindClick}
                                    onOpenLegalInfo={onOpenLegalInfo}
                                    branchId={branchId}
                                />
                             </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </motion.div>
    );
};

export default App;