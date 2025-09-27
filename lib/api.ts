import axios from 'axios';

// API endpoints untuk Al-Quran
const QURAN_API_BASE = 'https://api.quran.com/api/v4';
// const QURAN_AUDIO_API = 'https://verses.quran.com';

export interface Surah {
  id: number;
  name: string;
  name_arabic: string;
  name_english: string;
  verses_count: number;
  revelation_place: string;
  revelation_order: number;
}

export interface Verse {
  id: number;
  verse_number: number;
  verse_key: string;
  text_uthmani: string;
  text_uthmani_simple: string;
  text_imlaei: string;
  text_imlaei_simple: string;
  text_indopak: string;
  text_simple: string;
  juz_number: number;
  hizb_number: number;
  rub_number: number;
  sajdah_type: string | null;
  sajdah_number: number | null;
  page_number: number;
  words: Array<Record<string, unknown>>;
  translations: Translation[];
  audio: Audio;
}

export interface Translation {
  id: number;
  language_name: string;
  text: string;
  resource_name: string;
  resource_id: number;
}

export interface Audio {
  url: string;
  segments: number[][];
}

export interface Reciter {
  id: number;
  name: string;
  arabic_name: string;
  relative_path: string;
  format: string;
  files_size: number;
}

// Fungsi untuk mendapatkan daftar surah
export const getSurahs = async (): Promise<Surah[]> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/chapters`);
    console.log('Surahs API response:', response.data); // Debug log
    return response.data.chapters || [];
  } catch (error) {
    console.error('Error fetching surahs:', error);
    throw new Error('Gagal mengambil data surah');
  }
};

// Fungsi untuk mendapatkan ayat dari surah tertentu
export const getVerses = async (surahId: number): Promise<{ verses: Verse[]; pagination: Record<string, unknown> }> => {
  try {
    // First try: Get all verses with high per_page
    const params = new URLSearchParams();
    params.append('per_page', '1000'); // High number to get all verses
    params.append('translations', '33'); // Indonesian translation
    params.append('text_type', 'uthmani'); // Ensure we get Uthmani text
    params.append('fields', 'text_uthmani,text_uthmani_simple,text_imlaei,text_imlaei_simple,text_simple,text_indopak,translations,audio,verse_key,verse_number,juz_number,hizb_number,rub_number,page_number,sajdah_type,sajdah_number,words'); // Request specific fields
    
    const response = await axios.get(`${QURAN_API_BASE}/verses/by_chapter/${surahId}?${params.toString()}`);
    console.log('Verses API response for surah', surahId, ':', response.data); // Debug log
    console.log('Total verses in response:', response.data.verses?.length); // Debug log
    console.log('Pagination info:', response.data.pagination); // Debug log
    
    // If we got all verses, return them
    if (response.data.verses && response.data.verses.length > 0) {
      return response.data;
    }
    
    // Fallback: Try with different approach - get verses in chunks if needed
    console.log('Trying fallback approach for surah', surahId);
    const fallbackParams = new URLSearchParams();
    fallbackParams.append('per_page', '50'); // Smaller chunks
    fallbackParams.append('translations', '33');
    fallbackParams.append('text_type', 'uthmani');
    fallbackParams.append('fields', 'text_uthmani,text_uthmani_simple,text_imlaei,text_imlaei_simple,text_simple,text_indopak,translations,audio,verse_key,verse_number,juz_number,hizb_number,rub_number,page_number,sajdah_type,sajdah_number,words');
    
    const fallbackResponse = await axios.get(`${QURAN_API_BASE}/verses/by_chapter/${surahId}?${fallbackParams.toString()}`);
    console.log('Fallback response:', fallbackResponse.data);
    
    return fallbackResponse.data;
  } catch (error) {
    console.error('Error fetching verses:', error);
    throw new Error('Gagal mengambil data ayat');
  }
};

// Fungsi untuk mendapatkan terjemahan
export const getTranslations = async (surahId: number, verseId?: number, language: string = 'id'): Promise<Translation[]> => {
  try {
    let url = `${QURAN_API_BASE}/verses/by_chapter/${surahId}`;
    if (verseId) {
      url = `${QURAN_API_BASE}/verses/${surahId}:${verseId}`;
    }
    url += `?translations=${language}`;
    
    const response = await axios.get(url);
    return response.data.verses?.[0]?.translations || [];
  } catch (error) {
    console.error('Error fetching translations:', error);
    throw new Error('Gagal mengambil terjemahan');
  }
};

// Fungsi untuk mendapatkan audio dari quran.gading.dev API
export const getAudio = async (surahId: number, verseId: number): Promise<string> => {
  try {
    // Try to get audio from quran.gading.dev API first
    const response = await axios.get(`https://api.quran.gading.dev/surah/${surahId}`);
    
    if (response.data && response.data.data && response.data.data.verses) {
      const verse = response.data.data.verses.find((v: Record<string, unknown>) => (v.number as Record<string, unknown>).inSurah === verseId);
      
      if (verse && verse.audio) {
        // Use primary audio URL from the API
        if (verse.audio.primary) {
          console.log('Using primary audio URL from quran.gading.dev:', verse.audio.primary);
          return verse.audio.primary;
        }
        
        // Use secondary audio URL if primary is not available
        if (verse.audio.secondary && verse.audio.secondary.length > 0) {
          console.log('Using secondary audio URL from quran.gading.dev:', verse.audio.secondary[0]);
          return verse.audio.secondary[0];
        }
      }
    }
    
    // Fallback to everyayah.com if API doesn't have audio
    console.log('API audio not available, using fallback');
    const fallbackUrl = `https://everyayah.com/data/Alafasy_128kbps/${surahId}${verseId.toString().padStart(3, '0')}.mp3`;
    return fallbackUrl;
    
  } catch (error) {
    console.error('Error fetching audio from quran.gading.dev:', error);
    // Return fallback URL even if there's an error
    const fallbackUrl = `https://everyayah.com/data/Alafasy_128kbps/${surahId}${verseId.toString().padStart(3, '0')}.mp3`;
    return fallbackUrl;
  }
};

// Fungsi untuk mendapatkan daftar reciter
export const getReciters = async (): Promise<Reciter[]> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/resources/recitations`);
    return response.data.recitations;
  } catch (error) {
    console.error('Error fetching reciters:', error);
    throw new Error('Gagal mengambil data reciter');
  }
};

// Fungsi untuk mencari ayat berdasarkan kata kunci
export const searchVerses = async (query: string, language: string = 'id'): Promise<{ verses: Verse[] }> => {
  try {
    const response = await axios.get(`${QURAN_API_BASE}/search?q=${encodeURIComponent(query)}&language=${language}`);
    return response.data;
  } catch (error) {
    console.error('Error searching verses:', error);
    throw new Error('Gagal mencari ayat');
  }
};
