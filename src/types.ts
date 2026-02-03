export interface Message {
    role: 'doctor' | 'patient';
    originalText: string;
    translatedText: string;
    audioUrl?: string | null;
    timestamp: Date;
}

export interface Conversation {
    conversationId: string;
    doctorLanguage: string;
    patientLanguage: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
}

export const LANGUAGES = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    pt: 'Portuguese',
    ru: 'Russian',
    zh: 'Chinese',
    ja: 'Japanese',
    ar: 'Arabic',
    hi: 'Hindi',
};
