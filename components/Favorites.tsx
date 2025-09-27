'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Heart, Trash2, Play, Pause } from 'lucide-react';
import { formatVerseKey, formatArabicText } from '@/lib/utils';
import { getAudio } from '@/lib/api';
import toast from 'react-hot-toast';

interface FavoriteVerse {
  id: number;
  surahId: number;
  surahName: string;
  verseNumber: number;
  text: string;
  translation: string;
  timestamp: number;
}

const Favorites: React.FC = () => {
  const [favorites, setFavorites] = useState<FavoriteVerse[]>([]);
  const [currentAudio, setCurrentAudio] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showTranslations, setShowTranslations] = useState(true);

  // Load favorites from localStorage
  useEffect(() => {
    const savedFavorites = localStorage.getItem('quran-favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error loading favorites:', error);
      }
    }
  }, []);

  // Load settings from localStorage on mount
  useEffect(() => {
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

  // Save favorites to localStorage
  const saveFavorites = (newFavorites: FavoriteVerse[]) => {
    setFavorites(newFavorites);
    localStorage.setItem('quran-favorites', JSON.stringify(newFavorites));
  };

  const removeFavorite = (verseId: number) => {
    const newFavorites = favorites.filter(fav => fav.id !== verseId);
    saveFavorites(newFavorites);
    toast.success('Ayat dihapus dari favorit');
  };

  const clearAllFavorites = () => {
    if (favorites.length === 0) return;
    
    if (window.confirm('Apakah Anda yakin ingin menghapus semua favorit?')) {
      saveFavorites([]);
      toast.success('Semua favorit telah dihapus');
    }
  };

  const handlePlayAudio = async (verse: FavoriteVerse) => {
    try {
      if (currentAudio === `audio-${verse.id}`) {
        setIsPlaying(!isPlaying);
        return;
      }

      let audioUrl = '';
      try {
        audioUrl = await getAudio(verse.surahId, verse.verseNumber);
      } catch (apiError) {
        console.log('API audio failed, using fallback:', apiError);
        audioUrl = `https://cdn.alquran.cloud/media/audio/ayah/ar.alafasy/${verse.verseNumber}`;
      }

      setCurrentAudio(`audio-${verse.id}`);
      setIsPlaying(true);
      
      const audio = new Audio(audioUrl);
      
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
          `https://cdn.alquran.cloud/media/audio/ayah/ar.alafasy/${verse.verseNumber}`,
          `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${verse.verseNumber}.mp3`,
          `https://www.everyayah.com/data/Alafasy_128kbps/${verse.surahId}${verse.verseNumber.toString().padStart(3, '0')}.mp3`,
          `https://quran.com/audio/1/${verse.surahId}/${verse.verseNumber}`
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
        setIsPlaying(false);
        setCurrentAudio(null);
      };
      
      audio.play();
    } catch {
      toast.error('Gagal memutar audio');
    }
  };

  if (favorites.length === 0) {
    return (
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Ayat Favorit
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Simpan ayat-ayat yang Anda sukai untuk dibaca kembali
        </p>
        </motion.div>

        <Card>
          <CardContent className="text-center py-12">
            <Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Belum Ada Favorit
            </h3>
            <p className="text-gray-500 mb-6">
              Klik tombol hati pada ayat untuk menambahkannya ke favorit
            </p>
            <Button
              onClick={() => window.location.href = '#quran'}
              className="flex items-center space-x-2 mx-auto"
            >
              <Heart className="w-4 h-4" />
              <span>Mulai Membaca Al-Quran</span>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
          Ayat Favorit
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          {favorites.length} ayat tersimpan
        </p>
      </motion.div>

      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Daftar Favorit
        </h3>
        <Button
          variant="outline"
          onClick={clearAllFavorites}
          className="text-red-600 border-red-300 hover:bg-red-50"
        >
          <Trash2 className="w-4 h-4 mr-2" />
          Hapus Semua
        </Button>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {favorites.map((verse, index) => (
            <motion.div
              key={verse.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="bg-pink-100 dark:bg-pink-900 text-pink-800 dark:text-pink-200 text-sm font-medium px-3 py-1 rounded-full">
                        {formatVerseKey(verse.surahId, verse.verseNumber)}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {verse.surahName}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePlayAudio(verse)}
                      >
                        {isPlaying && currentAudio === `audio-${verse.id}` ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4" />
                        )}
                      </Button>
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => removeFavorite(verse.id)}
                        className="text-red-600 border-red-300 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="text-right text-lg leading-relaxed font-arabic">
                      {formatArabicText(verse.text)}
                    </div>
                    
                    {showTranslations && (
                      <div className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
                        {verse.translation}
                      </div>
                    )}
                  </div>
                  
                  <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                    Ditambahkan: {new Date(verse.timestamp).toLocaleDateString('id-ID')}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Favorites;
