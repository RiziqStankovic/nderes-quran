'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { getSurahs, getVerses, getAudio, type Surah, type Verse } from '@/lib/api';
import { formatSurahName, formatVerseKey, formatArabicText, cleanTranslationText } from '@/lib/utils';
import { getVerseArabicText } from '@/lib/verseData';
import ArabicTextWithTooltip from '@/components/ArabicTextWithTooltip';
import AudioControls from '@/components/AudioControls';
import Settings from '@/components/Settings';
import { Search, Play, Pause, BookOpen, Heart, Settings as SettingsIcon } from 'lucide-react';
import toast from 'react-hot-toast';

interface QuranReaderProps {
  onVerseSelect?: (verse: Verse) => void;
}

const QuranReader: React.FC<QuranReaderProps> = () => {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [verses, setVerses] = useState<Verse[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState('');
  const [currentAudio, setCurrentAudio] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [verseSearchQuery, setVerseSearchQuery] = useState('');
  const [filteredVerses, setFilteredVerses] = useState<Verse[]>([]);
  const [showAudioControls, setShowAudioControls] = useState(false);
  const [currentPlayingVerse, setCurrentPlayingVerse] = useState<number>(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [currentAudioElement, setCurrentAudioElement] = useState<HTMLAudioElement | null>(null);
  const [showTranslations, setShowTranslations] = useState(true);
  const [showSettings, setShowSettings] = useState(false);

  // Load surahs on component mount
  useEffect(() => {
    loadSurahs();
    
    // Load settings from localStorage
    const savedShowTranslations = localStorage.getItem('quran-show-translations');
    if (savedShowTranslations !== null) {
      setShowTranslations(JSON.parse(savedShowTranslations));
    }
  }, []);

  // Listen for translation toggle events
  useEffect(() => {
    const handleTranslationToggle = (event: CustomEvent) => {
      setShowTranslations(event.detail);
    };

    window.addEventListener('translationToggle', handleTranslationToggle as EventListener);
    
    return () => {
      window.removeEventListener('translationToggle', handleTranslationToggle as EventListener);
    };
  }, []);

  // Cleanup audio on component unmount
  useEffect(() => {
    return () => {
      if (currentAudioElement) {
        currentAudioElement.pause();
        currentAudioElement.remove();
      }
    };
  }, [currentAudioElement]);

  // Debounce search query
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [searchQuery]);

  // Filter verses based on verse number search
  useEffect(() => {
    if (!verseSearchQuery.trim()) {
      setFilteredVerses(verses);
      return;
    }

    const verseNumber = parseInt(verseSearchQuery);
    const maxVerses = selectedSurah?.verses_count || 0;
    
    if (!isNaN(verseNumber) && verseNumber > 0 && verseNumber <= maxVerses) {
      const filtered = verses.filter(verse => 
        verse.verse_number === verseNumber
      );
      setFilteredVerses(filtered);
    } else {
      // If verse number is out of range, show empty array
      setFilteredVerses([]);
    }
  }, [verseSearchQuery, verses, selectedSurah]);

  const loadSurahs = async () => {
    try {
      setLoading(true);
      const data = await getSurahs();
      console.log('Loaded surahs:', data); // Debug log
      
      // Ensure all surahs have proper names
      const processedSurahs = data.map(surah => ({
        ...surah,
        name_arabic: surah.name_arabic || surah.name || 'غير محدد',
        name_english: surah.name_english || (surah as unknown as Record<string, unknown>).name_simple as string || (surah as unknown as Record<string, unknown>).translated_name as string || 'Unknown'
      }));
      
      setSurahs(processedSurahs);
    } catch (error) {
      console.error('Error loading surahs:', error);
      toast.error('Gagal memuat daftar surah');
    } finally {
      setLoading(false);
    }
  };

  const loadVerses = async (surahId: number) => {
    try {
      setLoading(true);
      
      // Load all verses for the surah (no pagination)
      const data = await getVerses(surahId);
      console.log('Verses data:', data); // Debug log
      console.log('Total verses loaded:', data.verses?.length); // Debug log
      
      // Sort verses by verse_number to ensure correct order
      const sortedVerses = (data.verses || []).sort((a, b) => a.verse_number - b.verse_number);
      setVerses(sortedVerses);
    } catch (error) {
      console.error('Error loading verses:', error);
      toast.error('Gagal memuat ayat');
    } finally {
      setLoading(false);
    }
  };

  const handleSurahSelect = (surah: Surah) => {
    setSelectedSurah(surah);
    loadVerses(surah.id);
    setVerseSearchQuery(''); // Reset verse search when selecting new surah
    
    // Show toast for mobile users
    if (window.innerWidth < 1024) {
      toast.success(`Membuka ${formatSurahName(surah)}...`, {
        duration: 2000,
        position: 'top-center',
      });
    }
    
    // Auto-scroll to verses section on mobile (screen width < 1024px)
    setTimeout(() => {
      if (window.innerWidth < 1024) {
        const versesSection = document.getElementById('verses-section');
        if (versesSection) {
          versesSection.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start' 
          });
        }
      }
    }, 100);
  };

  const handleVerseSearch = (query: string) => {
    setVerseSearchQuery(query);
    
    // If searching for a specific verse number, scroll to it
    const verseNumber = parseInt(query);
    const maxVerses = selectedSurah?.verses_count || 0;
    
    if (!isNaN(verseNumber) && verseNumber > 0 && verseNumber <= maxVerses) {
      setTimeout(() => {
        const verseElement = document.getElementById(`verse-${verseNumber}`);
        if (verseElement) {
          verseElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center' 
          });
          
          // Highlight the verse briefly
          verseElement.classList.add('ring-2', 'ring-green-700', 'ring-opacity-50');
          setTimeout(() => {
            verseElement.classList.remove('ring-2', 'ring-green-700', 'ring-opacity-50');
          }, 2000);
        }
      }, 100);
    } else if (query.trim() && (!isNaN(verseNumber) && verseNumber > maxVerses)) {
      // Show error toast for out of range verse number
      toast.error(`Nomor ayat ${verseNumber} tidak ada. Surah ini hanya memiliki ${maxVerses} ayat.`, {
        duration: 3000,
        position: 'top-center',
      });
    }
  };

  const handlePlayAudio = async (verse: Verse, autoNext: boolean = false) => {
    try {
      console.log('Playing audio for verse:', verse.verse_number); // Debug log
      
      // Always stop current audio first
      if (currentAudioElement) {
        currentAudioElement.pause();
        currentAudioElement.currentTime = 0;
        currentAudioElement.remove();
      }

      // Also stop any other audio elements
      const allAudioElements = document.querySelectorAll('audio');
      allAudioElements.forEach(audio => {
        audio.pause();
        audio.currentTime = 0;
        audio.remove();
      });

      // Reset all audio states
      setIsPlaying(false);
      setCurrentAudio(null);
      setCurrentAudioElement(null);
      
      // Check if this is the same verse that was playing
      const wasPlayingSameVerse = currentAudio === `audio-${verse.id}` && isPlaying;
      
      if (wasPlayingSameVerse && !autoNext) {
        // If clicking the same verse that was playing, just stop
        setShowAudioControls(false);
        return;
      }

      // Try different audio URL patterns
      let audioUrl = '';
      try {
        audioUrl = await getAudio(selectedSurah?.id || 1, verse.verse_number);
      } catch (apiError) {
        console.log('API audio failed, trying direct URL:', apiError);
        // Fallback to direct URL pattern
        audioUrl = `https://everyayah.com/data/Alafasy_128kbps/${selectedSurah?.id}${verse.verse_number.toString().padStart(3, '0')}.mp3`;
      }

      console.log('Audio URL:', audioUrl); // Debug log
      
      setCurrentAudio(`audio-${verse.id}`);
      setIsPlaying(true);
      setCurrentPlayingVerse(verse.verse_number);
      setShowAudioControls(true);

      // Auto scroll to the verse being played
      setTimeout(() => {
        const verseElement = document.getElementById(`verse-${verse.verse_number}`);
        if (verseElement) {
          verseElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'center',
            inline: 'nearest'
          });
          
          // Add highlight effect
          verseElement.classList.add('ring-2', 'ring-green-500', 'ring-opacity-50');
          setTimeout(() => {
            verseElement.classList.remove('ring-2', 'ring-green-500', 'ring-opacity-50');
          }, 2000);
        }
      }, 100);
      
      // Create and play audio
      const audio = new Audio(audioUrl);
      setCurrentAudioElement(audio);
      
      audio.onloadstart = () => {
        console.log('Audio loading started');
        toast.loading('Memuat audio...', { id: 'audio-loading' });
      };
      audio.oncanplay = () => {
        console.log('Audio can play');
        toast.dismiss('audio-loading');
        toast.success('Audio siap diputar');
      };
      audio.onerror = (e) => {
        console.error('Audio error:', e);
        console.log('Trying fallback audio URLs...');
        
        // Try multiple fallback URLs
        const fallbackUrls = [
          `https://cdn.alquran.cloud/media/audio/ayah/ar.alafasy/${verse.verse_number}`,
          `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${verse.verse_number}.mp3`,
          `https://www.everyayah.com/data/Alafasy_128kbps/${selectedSurah?.id}${verse.verse_number.toString().padStart(3, '0')}.mp3`,
          `https://quran.com/audio/1/${selectedSurah?.id}/${verse.verse_number}`
        ];
        
        let currentFallbackIndex = 0;
        
        const tryNextFallback = () => {
          if (currentFallbackIndex >= fallbackUrls.length) {
            console.error('All fallback URLs failed');
            toast.error('Gagal memutar audio');
            setIsPlaying(false);
            setCurrentAudio(null);
            return;
          }
          
          const fallbackUrl = fallbackUrls[currentFallbackIndex];
          console.log(`Trying fallback URL ${currentFallbackIndex + 1}:`, fallbackUrl);
          
          const fallbackAudio = new Audio(fallbackUrl);
          fallbackAudio.onerror = () => {
            console.error(`Fallback URL ${currentFallbackIndex + 1} failed`);
            currentFallbackIndex++;
            tryNextFallback();
          };
          fallbackAudio.oncanplay = () => {
            console.log(`Fallback URL ${currentFallbackIndex + 1} loaded successfully`);
            fallbackAudio.play();
          };
          fallbackAudio.load();
        };
        
        tryNextFallback();
      };
      
      audio.onended = () => {
        console.log('Audio ended');
        setIsPlaying(false);
        setCurrentAudio(null);
        setCurrentAudioElement(null);
        
        // Auto next to next verse
        if (isAutoPlaying && selectedSurah) {
          const nextVerseNumber = verse.verse_number + 1;
          if (nextVerseNumber <= selectedSurah.verses_count) {
            const nextVerse = verses.find(v => v.verse_number === nextVerseNumber);
            if (nextVerse) {
              setTimeout(() => {
                handlePlayAudio(nextVerse, true);
                // Auto scroll to next verse
                scrollToCurrentVerse(nextVerseNumber);
              }, 500); // Small delay before next verse
            }
          } else {
            // End of surah
            setIsAutoPlaying(false);
            setShowAudioControls(false);
            toast.success('Surah selesai');
          }
        }
      };
      
      await audio.play();
      console.log('Audio play started');
      
    } catch (error) {
      console.error('Error playing audio:', error);
      toast.error('Gagal memutar audio');
      setIsPlaying(false);
      setCurrentAudio(null);
    }
  };

  // Audio control functions
  const handlePlayPause = () => {
    if (isPlaying && currentAudioElement) {
      setIsPlaying(false);
      currentAudioElement.pause();
    } else if (currentAudioElement) {
      setIsPlaying(true);
      currentAudioElement.play();
    }
  };

  const handlePrevious = () => {
    if (currentPlayingVerse > 1) {
      const prevVerse = verses.find(v => v.verse_number === currentPlayingVerse - 1);
      if (prevVerse) {
        handlePlayAudio(prevVerse, true);
        scrollToCurrentVerse(prevVerse.verse_number);
      }
    }
  };

  const handleNext = () => {
    if (selectedSurah && currentPlayingVerse < selectedSurah.verses_count) {
      const nextVerse = verses.find(v => v.verse_number === currentPlayingVerse + 1);
      if (nextVerse) {
        handlePlayAudio(nextVerse, true);
        scrollToCurrentVerse(nextVerse.verse_number);
      }
    }
  };

  // Function to scroll to current playing verse
  const scrollToCurrentVerse = (verseNumber: number) => {
    setTimeout(() => {
      const verseElement = document.getElementById(`verse-${verseNumber}`);
      if (verseElement) {
        verseElement.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'center',
          inline: 'nearest'
        });
        
        // Add highlight effect
        verseElement.classList.add('ring-2', 'ring-green-500', 'ring-opacity-50');
        setTimeout(() => {
          verseElement.classList.remove('ring-2', 'ring-green-500', 'ring-opacity-50');
        }, 2000);
      }
    }, 100);
  };

  const handleStop = () => {
    setIsPlaying(false);
    setCurrentAudio(null);
    setShowAudioControls(false);
    setIsAutoPlaying(false);
    
    if (currentAudioElement) {
      currentAudioElement.pause();
      currentAudioElement.currentTime = 0;
      currentAudioElement.remove();
      setCurrentAudioElement(null);
    }
    
    // Also clean up any other audio elements
    const allAudioElements = document.querySelectorAll('audio');
    allAudioElements.forEach(audio => {
      audio.pause();
      audio.currentTime = 0;
      audio.remove();
    });
  };

  const handleToggleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
    if (isAutoPlaying) {
      toast.success('Auto play dimatikan');
    } else {
      toast.success('Auto play diaktifkan');
    }
  };

  const toggleFavorite = (verse: Verse) => {
    const favoriteKey = `quran-favorites`;
    const existingFavorites = JSON.parse(localStorage.getItem(favoriteKey) || '[]');
    
    const favoriteVerse = {
      id: verse.id,
      surahId: selectedSurah?.id || 0,
      surahName: selectedSurah?.name_english || '',
      verseNumber: verse.verse_number,
      text: verse.text_uthmani,
      translation: verse.translations?.[0]?.text || '',
      timestamp: Date.now()
    };

    const isAlreadyFavorite = existingFavorites.some((fav: Record<string, unknown>) => fav.id === verse.id);
    
    if (isAlreadyFavorite) {
      const newFavorites = existingFavorites.filter((fav: Record<string, unknown>) => fav.id !== verse.id);
      localStorage.setItem(favoriteKey, JSON.stringify(newFavorites));
      setFavorites(prev => prev.filter(id => id !== verse.id));
      toast.success('Ayat dihapus dari favorit');
    } else {
      const newFavorites = [...existingFavorites, favoriteVerse];
      localStorage.setItem(favoriteKey, JSON.stringify(newFavorites));
      setFavorites(prev => [...prev, verse.id]);
      toast.success('Ayat ditambahkan ke favorit');
    }
  };

  // Memoized filtered surahs for better performance
  const filteredSurahs = useMemo(() => {
    if (!debouncedSearchQuery.trim()) {
      return surahs;
    }
    
    const query = debouncedSearchQuery.toLowerCase().trim();
    
    return surahs.filter(surah => {
      const englishName = String(surah.name_english || '').toLowerCase();
      const arabicName = String(surah.name_arabic || '');
      const simpleName = String((surah as unknown as Record<string, unknown>).name_simple || '').toLowerCase();
      
      return englishName.includes(query) || 
             arabicName.includes(query) ||
             simpleName.includes(query);
    });
  }, [surahs, debouncedSearchQuery]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
          Nderes Quran
        </h1>
        <p className="text-gray-700 dark:text-gray-300 text-lg font-medium">
          Baca, dengarkan, dan pahami Al-Quran
        </p>
      </motion.div>

      {/* Search and Settings */}
      <div className="flex items-center space-x-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex-1"
        >
          <Input
            placeholder={searchQuery !== debouncedSearchQuery ? "Mencari..." : "Cari surah (nama Arab/Inggris)..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="w-4 h-4" />}
          />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowSettings(true)}
            className="flex items-center space-x-2"
          >
            <SettingsIcon className="w-4 h-4" />
            <span>Pengaturan</span>
          </Button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Surah List */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-gray-900 dark:text-gray-100">
                <BookOpen className="w-5 h-5 text-green-700 dark:text-green-400" />
                <span>Daftar Surah</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 max-h-96 overflow-y-auto">
              {loading ? (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-12 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                  ))}
                </div>
              ) : searchQuery && searchQuery !== debouncedSearchQuery ? (
                <div className="flex items-center justify-center py-8">
                  <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                    <div className="w-4 h-4 border-2 border-gray-300 dark:border-gray-600 border-t-transparent rounded-full animate-spin" />
                    <span>Mencari...</span>
                  </div>
                </div>
              ) : filteredSurahs.length === 0 && debouncedSearchQuery ? (
                <div className="flex items-center justify-center py-8">
                  <div className="text-center">
                    <Search className="w-8 h-8 text-gray-400 dark:text-gray-500 mx-auto mb-2" />
                    <p className="text-gray-500 dark:text-gray-400">Tidak ada surah yang ditemukan</p>
                    <p className="text-sm text-gray-400 dark:text-gray-500">Coba kata kunci lain</p>
                  </div>
                </div>
              ) : (
                <AnimatePresence>
                  {filteredSurahs.map((surah, index) => (
                    <motion.div
                      key={surah.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ 
                        duration: 0.2,
                        delay: Math.min(index * 0.02, 0.1) // Faster animation with max delay
                      }}
                    >
                      <Button
                        variant={selectedSurah?.id === surah.id ? 'primary' : 'ghost'}
                        className={`w-full justify-start h-auto p-4 text-left transition-all duration-300 ${
                          selectedSurah?.id === surah.id
                            ? 'bg-gradient-to-b from-green-600 to-green-800 dark:from-green-600 dark:to-green-800 text-white dark:text-white border-0 shadow-lg scale-105'
                            : 'hover:bg-green-50 dark:hover:bg-gray-700 border border-transparent hover:border-green-200 dark:hover:border-gray-600 hover:scale-102'
                        }`}
                        onClick={() => handleSurahSelect(surah)}
                      >
                        <div className="w-full">
                          <div className={`text-lg font-semibold ${
                            selectedSurah?.id === surah.id 
                              ? 'text-white' 
                              : 'text-gray-900 dark:text-gray-100'
                          }`}>
                            {formatSurahName(surah)}
                          </div>
                          <div className={`text-sm ${
                            selectedSurah?.id === surah.id 
                              ? 'text-green-100' 
                              : 'text-gray-600 dark:text-gray-400'
                          }`}>
                            {surah.verses_count || 0} ayat • {surah.revelation_place || 'Unknown'}
                          </div>
                        </div>
                      </Button>
                    </motion.div>
                  ))}
                </AnimatePresence>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Verses */}
        <motion.div
          id="verses-section"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <CardTitle className="text-gray-900 dark:text-gray-100">
                  {selectedSurah ? formatSurahName(selectedSurah) : 'Pilih Surah'}
                </CardTitle>
                {selectedSurah && (
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      placeholder="Cari nomor ayat..."
                      value={verseSearchQuery}
                      onChange={(e) => handleVerseSearch(e.target.value)}
                      className="w-32 sm:w-40"
                      min="1"
                      max={selectedSurah.verses_count || 999}
                    />
                    {verseSearchQuery && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setVerseSearchQuery('');
                          setFilteredVerses(verses);
                        }}
                        className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                      >
                        ✕
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6 max-h-96 overflow-y-auto">
              {loading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="space-y-2">
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                      <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />
                      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded animate-pulse w-3/4" />
                    </div>
                  ))}
                </div>
              ) : (verseSearchQuery ? filteredVerses : verses).length > 0 ? (
                <AnimatePresence>
                  {(verseSearchQuery ? filteredVerses : verses).map((verse, index) => (
                    <motion.div
                      id={`verse-${verse.verse_number}`}
                      key={verse.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.05 }}
                      className={`p-6 border rounded-lg hover:shadow-md transition-all duration-300 ${
                        currentPlayingVerse === verse.verse_number && isPlaying
                          ? 'border-green-500 dark:border-green-400 shadow-lg ring-2 ring-green-500 ring-opacity-30 bg-green-50 dark:bg-green-900/20'
                          : 'border-green-200 dark:border-gray-700 bg-transparent dark:bg-gray-800 hover:bg-green-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2">
                          <span className="bg-green-200 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm font-medium px-2 py-1 rounded">
                            {formatVerseKey(selectedSurah?.id || 0, verse.verse_number)}
                          </span>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => toggleFavorite(verse)}
                          >
                            <Heart 
                              className={`w-4 h-4 ${
                                favorites.includes(verse.id) 
                                  ? 'text-red-500 fill-current' 
                                  : 'text-gray-400'
                              }`} 
                            />
                          </Button>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            // Only enable auto play if it's not already enabled
                            if (!isAutoPlaying && (!isPlaying || currentAudio !== `audio-${verse.id}`)) {
                              setIsAutoPlaying(true);
                            }
                            handlePlayAudio(verse);
                          }}
                        >
                          {isPlaying && currentAudio === `audio-${verse.id}` ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="text-2xl font-semibold text-gray-900 dark:text-gray-100">
                          {(() => {
                            // Debug: Log all available text fields
                            console.log('Verse data for', verse.verse_number, ':', {
                              text_uthmani: verse.text_uthmani,
                              text_simple: verse.text_simple,
                              text_imlaei: verse.text_imlaei,
                              text_uthmani_simple: verse.text_uthmani_simple,
                              text_imlaei_simple: verse.text_imlaei_simple,
                              text_indopak: verse.text_indopak,
                              full_verse: verse
                            });
                            
                            // Try different Arabic text fields in order of preference
                            let arabicText = verse.text_uthmani || 
                                           verse.text_uthmani_simple || 
                                           verse.text_imlaei || 
                                           verse.text_imlaei_simple ||
                                           verse.text_simple || 
                                           verse.text_indopak ||
                                           (verse as unknown as Record<string, unknown>).text as string;
                            
                            // If no Arabic text from API, try fallback data
                            if (!arabicText && selectedSurah) {
                              const fallbackText = getVerseArabicText(selectedSurah.id, verse.verse_number);
                              if (fallbackText) {
                                arabicText = fallbackText;
                                console.log('Using fallback Arabic text for verse', verse.verse_number, ':', fallbackText);
                              }
                            }
                            
                            console.log('Selected Arabic text:', arabicText);
                            
                            if (arabicText) {
                              return (
                                <ArabicTextWithTooltip 
                                  text={formatArabicText(arabicText)} 
                                  className="text-2xl leading-relaxed"
                                />
                              );
                            } else {
                              return 'Teks Arab tidak tersedia';
                            }
                          })()}
                        </div>
                        
                        {showTranslations && verse.translations && verse.translations.length > 0 && (
                          <div className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed font-medium">
                            {cleanTranslationText(verse.translations[0].text)}
                          </div>
                        )}
                        {showTranslations && (!verse.translations || verse.translations.length === 0) && (
                          <div className="text-gray-500 dark:text-gray-400 text-sm italic">
                            Terjemahan tidak tersedia
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              ) : verseSearchQuery && filteredVerses.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Ayat nomor {verseSearchQuery} tidak ditemukan</p>
                  <p className="text-sm text-gray-400 mt-2">
                    {selectedSurah ? 
                      `Surah ${formatSurahName(selectedSurah)} hanya memiliki ${selectedSurah.verses_count || 0} ayat` :
                      'Pilih surah terlebih dahulu'
                    }
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Coba nomor ayat 1-{selectedSurah?.verses_count || 0}
                  </p>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p>Pilih surah untuk mulai membaca</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Audio Controls */}
      <AudioControls
        isPlaying={isPlaying}
        currentVerse={currentPlayingVerse}
        totalVerses={selectedSurah?.verses_count || 0}
        surahName={selectedSurah ? formatSurahName(selectedSurah) : ''}
        onPlayPause={handlePlayPause}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onStop={handleStop}
        onToggleAutoPlay={handleToggleAutoPlay}
        isVisible={showAudioControls}
        isAutoPlaying={isAutoPlaying}
      />

      {/* Settings Modal */}
      {showSettings && (
        <Settings onClose={() => setShowSettings(false)} />
      )}

    </div>
  );
};

export default QuranReader;
