

import { Blob } from "@google/genai";

export enum AppState {
  SCHOOL_SPLASH,
  MAIN_VIEW,
  BOOKING_VIEW,
  DETAILS_VIEW,
  AI_CHAT_VIEW,
  REQUEST_CALLBACK_VIEW,
}

export enum GroupStatus {
    OPEN = 'набор открыт',
    PRE_REGISTRATION = 'предзапись',
    FULL = 'нет мест',
}

export enum StoryCtaType {
  BOOK_TRIAL = 'BOOK_TRIAL',
  BOOK_EVENT = 'BOOK_EVENT',
  REQUEST_CALLBACK = 'REQUEST_CALLBACK',
  AI_ASSISTANT = 'AI_ASSISTANT',
}

export interface StoryCta {
  text: string;
  type: StoryCtaType;
  details?: {
    eventTitle?: string;
  };
}

export interface Story {
  id: number;
  author: string;
  imageUrl: string;
  viewed?: boolean;
  cta?: StoryCta;
}

export interface BookingDetails {
  groupName: string;
  groupAge: string;
  groupSchedule?: { [day: string]: string; };
  directionName: string;
  trialDate?: Date;
  groupStatus: GroupStatus;
}

export interface Group {
    id: number;
    name: string;
    age: string;
    schedule?: {
        [day: string]: string;
    };
    unavailableDates?: string[];
    status: GroupStatus;
    description?: string;
    durationMinutes: number;
    directionName: string;
    takeWith?: string;
}

export interface Direction {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  tags: string[];
  groups: Group[];
}

export interface Specialist {
  id: number;
  name: string;
  title: string;
  quote: string;
  bio: string;
  imageUrl: string;
  videoUrl: string;
}

export interface SchoolData {
  name: string;
  subtitle: string;
  logoUrl: string;
  address: string;
  coverImageLowQualityUrl: string;
  coverImageHighQualityUrl: string;
  about: string;
  howToFind?: string;
  contacts: {
      phone: string;
      website: string;
      vk: string;
      telegram: string;
      whatsapp: string;
      legalName?: string;
      brandName?: string;
      inn?: string;
      ogrn?: string;
      addressText?: string;
      dpoEmail?: string;
      aiChat?: boolean;
  }
}

export interface Event {
    id: number;
    title: string;
    dateDescription: string;
    description:string;
    imageUrl: string;
}

export interface Price {
    id?: number;
    title: string;
    price?: string;
    priceRange?: string;
    period: string;
    features?: string[];
    currency?: string;
    sortOrder?: number;
}

export interface Promotion {
    id: number;
    title: string;
    description: string;
    sortOrder?: number;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
}

export interface Review {
  id: number;
  author: string;
  avatarUrl?: string;
  rating: number;
  text: string;
  coachId?: number;
  date?: string;
  url?: string;
}

export interface VideoReview {
  id: number;
  author: string;
  thumbnailUrl: string;
  videoUrl: string;
  childInfo: string;
}

export interface Faq {
  id: number;
  question: string;
  answer: string;
}

export enum MessageAuthor {
    USER = 'user',
    AI = 'ai',
}

export interface ChatMessage {
    author: MessageAuthor;
    text: string;
    options?: string[];
    isError?: boolean;
    action?: {
        name: string;
        details: {
            groupName?: string;
        };
    };
}

export interface AboutBlockProps {
  specialists: Specialist[];
  onSpecialistSelect: (specialist: Specialist) => void;
  isLoading: boolean;
}

export interface Country {
    id: number;
    name: string;
    flagemoji?: string;
}

export interface City {
    id: number;
    name: string;
}

export interface BranchSummary {
    id: number;
    name: string;
    address: string;
    district?: string;
    directions?: string;
    findInfo?: string;
}