'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { 
  Settings, 
  Eye, 
  EyeOff, 
  Volume2, 
  VolumeX, 
  Moon, 
  Sun, 
  Palette,
  Bell,
  Info
} from 'lucide-react';
import toast from 'react-hot-toast';

const SettingsPage: React.FC = () => {
  const [showTranslations, setShowTranslations] = useState(true);
  const [audioEnabled, setAudioEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [autoPlay, setAutoPlay] = useState(false);

  // Load settings from localStorage on mount
  useEffect(() => {
    const savedShowTranslations = localStorage.getItem('quran-show-translations');
    const savedAudioEnabled = localStorage.getItem('quran-audio-enabled');
    const savedDarkMode = localStorage.getItem('quran-dark-mode');
    const savedNotifications = localStorage.getItem('quran-notifications');
    const savedAutoPlay = localStorage.getItem('quran-auto-play');

    if (savedShowTranslations !== null) {
      setShowTranslations(JSON.parse(savedShowTranslations));
    }
    if (savedAudioEnabled !== null) {
      setAudioEnabled(JSON.parse(savedAudioEnabled));
    }
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
    if (savedNotifications !== null) {
      setNotifications(JSON.parse(savedNotifications));
    }
    if (savedAutoPlay !== null) {
      setAutoPlay(JSON.parse(savedAutoPlay));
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

  const handleToggleNotifications = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    saveSettings('quran-notifications', newValue);
    toast.success(newValue ? 'Notifikasi diaktifkan' : 'Notifikasi dimatikan');
  };

  const handleToggleAutoPlay = () => {
    const newValue = !autoPlay;
    setAutoPlay(newValue);
    saveSettings('quran-auto-play', newValue);
    toast.success(newValue ? 'Auto play diaktifkan' : 'Auto play dimatikan');
  };

  const settingsGroups = [
    {
      title: 'Tampilan',
      icon: Palette,
      settings: [
        {
          id: 'translations',
          title: 'Tampilkan Terjemahan',
          description: 'Menampilkan atau menyembunyikan terjemahan ayat',
          icon: showTranslations ? Eye : EyeOff,
          value: showTranslations,
          onToggle: handleToggleTranslations,
          color: 'green'
        },
        {
          id: 'darkMode',
          title: 'Mode Gelap',
          description: 'Mengaktifkan atau menonaktifkan mode gelap',
          icon: darkMode ? Moon : Sun,
          value: darkMode,
          onToggle: handleToggleDarkMode,
          color: 'purple'
        }
      ]
    },
    {
      title: 'Audio',
      icon: Volume2,
      settings: [
        {
          id: 'audio',
          title: 'Aktifkan Audio',
          description: 'Mengaktifkan atau menonaktifkan pemutaran audio ayat',
          icon: audioEnabled ? Volume2 : VolumeX,
          value: audioEnabled,
          onToggle: handleToggleAudio,
          color: 'blue'
        },
        {
          id: 'autoPlay',
          title: 'Auto Play',
          description: 'Memutar ayat berikutnya secara otomatis',
          icon: autoPlay ? Volume2 : VolumeX,
          value: autoPlay,
          onToggle: handleToggleAutoPlay,
          color: 'indigo'
        }
      ]
    },
    {
      title: 'Notifikasi',
      icon: Bell,
      settings: [
        {
          id: 'notifications',
          title: 'Notifikasi',
          description: 'Mengaktifkan atau menonaktifkan notifikasi',
          icon: notifications ? Bell : Bell,
          value: notifications,
          onToggle: handleToggleNotifications,
          color: 'yellow'
        }
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto">
          <Settings className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Pengaturan Aplikasi
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg">
          Sesuaikan pengalaman membaca Al-Quran sesuai keinginan Anda
        </p>
      </motion.div>

      {/* Settings Groups */}
      <div className="space-y-6">
        {settingsGroups.map((group, groupIndex) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIndex * 0.1 }}
          >
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700">
                <CardTitle className="flex items-center space-x-3 text-gray-900 dark:text-white">
                  <group.icon className="w-6 h-6 text-green-600 dark:text-green-400" />
                  <span>{group.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {group.settings.map((setting, settingIndex) => (
                    <motion.div
                      key={setting.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: (groupIndex * 0.1) + (settingIndex * 0.05) }}
                      className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          setting.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                          setting.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                          setting.color === 'purple' ? 'bg-purple-100 dark:bg-purple-900/30' :
                          setting.color === 'indigo' ? 'bg-indigo-100 dark:bg-indigo-900/30' :
                          setting.color === 'yellow' ? 'bg-yellow-100 dark:bg-yellow-900/30' :
                          'bg-gray-100 dark:bg-gray-700'
                        }`}>
                          <setting.icon className={`w-5 h-5 ${
                            setting.color === 'green' ? 'text-green-600 dark:text-green-400' :
                            setting.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                            setting.color === 'purple' ? 'text-purple-600 dark:text-purple-400' :
                            setting.color === 'indigo' ? 'text-indigo-600 dark:text-indigo-400' :
                            setting.color === 'yellow' ? 'text-yellow-600 dark:text-yellow-400' :
                            'text-gray-600 dark:text-gray-400'
                          }`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {setting.title}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {setting.description}
                          </p>
                        </div>
                      </div>
                      <motion.button
                        onClick={setting.onToggle}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          setting.value
                            ? setting.color === 'green' ? 'bg-green-600 dark:bg-green-500' :
                              setting.color === 'blue' ? 'bg-blue-600 dark:bg-blue-500' :
                              setting.color === 'purple' ? 'bg-purple-600 dark:bg-purple-500' :
                              setting.color === 'indigo' ? 'bg-indigo-600 dark:bg-indigo-500' :
                              setting.color === 'yellow' ? 'bg-yellow-600 dark:bg-yellow-500' :
                              'bg-green-600 dark:bg-green-500'
                            : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <motion.span
                          animate={{
                            x: setting.value ? 24 : 0,
                          }}
                          transition={{ type: "spring", stiffness: 400, damping: 17 }}
                          className="inline-block h-4 w-4 transform rounded-full bg-white shadow-lg border border-gray-200"
                        />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Info Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6"
      >
        <div className="flex items-start space-x-3">
          <Info className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
              Informasi Aplikasi
            </h3>
            <p className="text-blue-700 dark:text-blue-300 text-sm leading-relaxed">
              Pengaturan yang Anda ubah akan disimpan secara otomatis dan diterapkan di seluruh aplikasi. 
              Anda dapat mengubah pengaturan ini kapan saja sesuai kebutuhan Anda.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SettingsPage;
