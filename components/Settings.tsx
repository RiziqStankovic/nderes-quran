import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Settings as SettingsIcon, Eye, EyeOff, Volume2, VolumeX, Moon, Sun } from 'lucide-react';
import toast from 'react-hot-toast';

interface SettingsProps {
  onClose: () => void;
}

const Settings: React.FC<SettingsProps> = ({ onClose }) => {
  const [showTranslations, setShowTranslations] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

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

  // Save settings to localStorage
  const saveSettings = (key: string, value: boolean) => {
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
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('audioToggle', { detail: newValue }));
    
    toast.success(newValue ? 'Audio diaktifkan' : 'Audio dinonaktifkan');
  };

  const handleToggleDarkMode = () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    saveSettings('quran-dark-mode', newValue);
    
    // Apply dark mode to document
    if (newValue) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    
    // Dispatch custom event to notify other components
    window.dispatchEvent(new CustomEvent('themeToggle', { detail: newValue }));
    
    toast.success(newValue ? 'Mode gelap diaktifkan' : 'Mode terang diaktifkan');
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="border-0 shadow-none">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <CardTitle className="text-xl font-bold text-gray-900 dark:text-white flex items-center space-x-2">
                <SettingsIcon className="w-6 h-6 text-green-600 dark:text-green-400" />
                <span>Pengaturan</span>
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                ✕
              </Button>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Translation Toggle */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                  {showTranslations ? (
                    <Eye className="w-5 h-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <EyeOff className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Tampilkan Terjemahan
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Menampilkan atau menyembunyikan terjemahan ayat
                  </p>
                </div>
              </div>
              <motion.button
                onClick={handleToggleTranslations}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  showTranslations
                    ? 'bg-green-600 dark:bg-green-500'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <motion.span
                  animate={{
                    x: showTranslations ? 24 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg border border-gray-200"
                />
              </motion.button>
            </motion.div>

            {/* Audio Toggle */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  {audioEnabled ? (
                    <Volume2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  ) : (
                    <VolumeX className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Audio
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Mengaktifkan atau menonaktifkan audio
                  </p>
                </div>
              </div>
              <motion.button
                onClick={handleToggleAudio}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  audioEnabled
                    ? 'bg-blue-600 dark:bg-blue-500'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <motion.span
                  animate={{
                    x: audioEnabled ? 24 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg border border-gray-200"
                />
              </motion.button>
            </motion.div>

            {/* Dark Mode Toggle */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 rounded-xl border border-gray-200 dark:border-gray-600"
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  {darkMode ? (
                    <Moon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                  ) : (
                    <Sun className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">
                    Mode Gelap
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Mengaktifkan atau menonaktifkan mode gelap
                  </p>
                </div>
              </div>
              <motion.button
                onClick={handleToggleDarkMode}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  darkMode
                    ? 'bg-purple-600 dark:bg-purple-500'
                    : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <motion.span
                  animate={{
                    x: darkMode ? 24 : 0,
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                  className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg border border-gray-200"
                />
              </motion.button>
            </motion.div>

            {/* Close Button */}
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <Button
                onClick={onClose}
                className="w-full bg-green-600 dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-600 text-white font-semibold py-3 rounded-xl"
              >
                Tutup Pengaturan
              </Button>
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Settings;
