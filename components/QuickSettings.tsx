'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX, 
  Moon, 
  Sun, 
  Settings,
  ChevronDown
} from 'lucide-react';
import toast from 'react-hot-toast';

const QuickSettings: React.FC = () => {
  const [showTranslations, setShowTranslations] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedShowTranslations = localStorage.getItem('quran-show-translations');
    const savedAudioEnabled = localStorage.getItem('quran-audio-enabled');
    const savedDarkMode = localStorage.getItem('quran-dark-mode');

    if (savedShowTranslations !== null) {
      setShowTranslations(JSON.parse(savedShowTranslations));
    }
    if (savedAudioEnabled !== null) {
      setAudioEnabled(JSON.parse(savedAudioEnabled));
    }
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  // Helper to save settings to localStorage and dispatch event
  const saveSettings = (key: string, value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const handleToggleTranslations = () => {
    const newValue = !showTranslations;
    setShowTranslations(newValue);
    saveSettings('quran-show-translations', newValue);
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('translationToggle', { detail: newValue }));
    
    toast.success(newValue ? 'Terjemahan ditampilkan' : 'Terjemahan disembunyikan');
  };

  const handleToggleAudio = () => {
    const newValue = !audioEnabled;
    setAudioEnabled(newValue);
    saveSettings('quran-audio-enabled', newValue);
    toast.success(newValue ? 'Audio diaktifkan' : 'Audio dimatikan');
  };

  const handleToggleDarkMode = () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    saveSettings('quran-dark-mode', newValue);
    
    // Apply dark mode
    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    toast.success(newValue ? 'Mode gelap diaktifkan' : 'Mode terang diaktifkan');
  };

  return (
    <div className="relative">
      {/* Quick Settings Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400"
      >
        <Settings className="w-4 h-4" />
        <span className="hidden sm:inline">Pengaturan</span>
        <ChevronDown className={`w-3 h-3 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {/* Quick Settings Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />
            
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 z-50 overflow-hidden"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-3">
                <h3 className="text-white font-semibold text-sm">Pengaturan Cepat</h3>
                <p className="text-green-100 text-xs">Sesuaikan pengalaman Anda</p>
              </div>

              {/* Settings */}
              <div className="p-4 space-y-3">
                {/* Translation Toggle */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center">
                      {showTranslations ? (
                        <Eye className="w-4 h-4 text-green-600 dark:text-green-400" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-green-600 dark:text-green-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Terjemahan
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {showTranslations ? 'Ditampilkan' : 'Disembunyikan'}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    onClick={handleToggleTranslations}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      showTranslations ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <motion.span
                      animate={{ x: showTranslations ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="inline-block h-3 w-3 transform rounded-full bg-white shadow-sm"
                    />
                  </motion.button>
                </motion.div>

                {/* Audio Toggle */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                      {audioEnabled ? (
                        <Volume2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Audio
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {audioEnabled ? 'Diaktifkan' : 'Dimatikan'}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    onClick={handleToggleAudio}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      audioEnabled ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <motion.span
                      animate={{ x: audioEnabled ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="inline-block h-3 w-3 transform rounded-full bg-white shadow-sm"
                    />
                  </motion.button>
                </motion.div>

                {/* Dark Mode Toggle */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                      {darkMode ? (
                        <Moon className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      ) : (
                        <Sun className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">
                        Mode Gelap
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {darkMode ? 'Aktif' : 'Tidak Aktif'}
                      </p>
                    </div>
                  </div>
                  <motion.button
                    onClick={handleToggleDarkMode}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                      darkMode ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`}
                  >
                    <motion.span
                      animate={{ x: darkMode ? 16 : 0 }}
                      transition={{ type: "spring", stiffness: 400, damping: 17 }}
                      className="inline-block h-3 w-3 transform rounded-full bg-white shadow-sm"
                    />
                  </motion.button>
                </motion.div>
              </div>

              {/* Footer */}
              <div className="bg-gray-50 dark:bg-gray-700/50 px-4 py-3 border-t border-gray-200 dark:border-gray-600">
                <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  Pengaturan disimpan otomatis
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default QuickSettings;