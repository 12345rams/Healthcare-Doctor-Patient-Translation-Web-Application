import axios from 'axios';

// Free translation using MyMemory API (no API key required)
const MYMEMORY_URL = 'https://api.mymemory.translated.net/get';

export async function translateText(text: string, targetLang: string, sourceLang: string = 'en'): Promise<string> {
    try {
        // MyMemory API format: langpair=source|target
        const response = await axios.get(MYMEMORY_URL, {
            params: {
                q: text,
                langpair: `${sourceLang}|${targetLang}`,
            },
        });

        if (response.data && response.data.responseData && response.data.responseData.translatedText) {
            return response.data.responseData.translatedText;
        }

        // Fallback if response format is unexpected
        return text;
    } catch (error) {
        console.error('Translation error:', error);
        // Fallback: return original text if translation fails
        return text;
    }
}

// Language code mapping for common languages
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
