// Fallback data for Arabic verses
export const getVerseArabicText = (surahId: number, verseNumber: number): string => {
  // Al-Fatihah (Surah 1)
  if (surahId === 1) {
    const alFatihahVerses: { [key: number]: string } = {
      1: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
      2: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
      3: 'الرَّحْمَٰنِ الرَّحِيمِ',
      4: 'مَالِكِ يَوْمِ الدِّينِ',
      5: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      6: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      7: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ'
    };
    return alFatihahVerses[verseNumber] || '';
  }
  
  // Al-Baqarah (Surah 2) - First few verses
  if (surahId === 2) {
    const alBaqarahVerses: { [key: number]: string } = {
      1: 'الم',
      2: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ ۛ هُدًى لِّلْمُتَّقِينَ',
      3: 'الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ',
      4: 'وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ',
      5: 'أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ ۖ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ'
    };
    return alBaqarahVerses[verseNumber] || '';
  }
  
  // Add more surahs as needed
  return '';
};

// Check if we have fallback data for a verse
export const hasFallbackData = (surahId: number, verseNumber: number): boolean => {
  if (surahId === 1) return verseNumber >= 1 && verseNumber <= 7;
  if (surahId === 2) return verseNumber >= 1 && verseNumber <= 5;
  return false;
};
