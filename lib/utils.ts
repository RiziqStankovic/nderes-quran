import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Fungsi untuk memformat nomor surah dan ayat
export function formatVerseKey(surahNumber: number, verseNumber: number): string {
  return `${surahNumber}:${verseNumber}`;
}

// Fungsi untuk memformat nama surah
export function formatSurahName(surah: { name_arabic?: string; name_english?: string; id?: number; name_simple?: string }): string {
  let arabic = surah.name_arabic;
  let english = surah.name_english || (surah as Record<string, unknown>).name_simple as string;
  
  // Use fallback data if names are missing
  if (!arabic || !english || arabic === 'undefined' || english === 'undefined' || english === '[object Object]') {
    // Simple fallback without dynamic import
    const fallbackNames: Record<number, {arabic: string, english: string}> = {
      1: { arabic: 'الفاتحة', english: 'Al-Fatihah' },
      2: { arabic: 'البقرة', english: 'Al-Baqarah' },
      3: { arabic: 'آل عمران', english: 'Ali Imran' },
      4: { arabic: 'النساء', english: 'An-Nisa' },
      5: { arabic: 'المائدة', english: 'Al-Maidah' }
    };
    const fallback = fallbackNames[surah.id || 0] || { arabic: 'غير محدد', english: 'Unknown' };
    arabic = fallback.arabic;
    english = fallback.english;
  }
  
  return `${arabic} (${english})`;
}

// Fungsi untuk mendapatkan warna berdasarkan mood
export function getMoodColor(mood: string): string {
  const moodColors = {
    bahagia: 'text-green-600 bg-green-50 border-green-200',
    sedih: 'text-blue-600 bg-blue-50 border-blue-200',
    bingung: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    tenang: 'text-purple-600 bg-purple-50 border-purple-200',
    semangat: 'text-orange-600 bg-orange-50 border-orange-200',
    biasa: 'text-gray-600 bg-gray-50 border-gray-200'
  };
  
  return moodColors[mood as keyof typeof moodColors] || moodColors.biasa;
}

// Fungsi untuk mendapatkan emoji berdasarkan mood
export function getMoodEmoji(mood: string): string {
  const moodEmojis = {
    bahagia: '😊',
    sedih: '😢',
    bingung: '😕',
    tenang: '😌',
    semangat: '🔥',
    biasa: '😐'
  };
  
  return moodEmojis[mood as keyof typeof moodEmojis] || moodEmojis.biasa;
}

// Fungsi untuk memformat durasi audio
export function formatDuration(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
}

// Fungsi untuk debounce
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
}

// Fungsi untuk memformat teks Arab
export function formatArabicText(text: string | undefined | null): string {
  if (!text) return '';
  return text.replace(/\s+/g, ' ').trim();
}

// Function to clean HTML tags from translation text
export function cleanTranslationText(text: string): string {
  if (!text) return '';
  
  // Remove HTML tags
  let cleaned = text.replace(/<[^>]*>/g, '');
  
  // Remove footnote references like foot_note=134954
  cleaned = cleaned.replace(/foot_note=\d+/g, '');
  
  // Remove superscript numbers like ¹, ², ³, etc.
  cleaned = cleaned.replace(/[¹²³⁴⁵⁶⁷⁸⁹⁰]/g, '');
  
  // Remove extra spaces
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  return cleaned;
}

// Fungsi untuk memvalidasi input
export function validateInput(input: string, minLength: number = 1, maxLength: number = 1000): boolean {
  return input.length >= minLength && input.length <= maxLength;
}

// Fungsi untuk memformat tanggal
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  }).format(date);
}
