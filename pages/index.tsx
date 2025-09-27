import React, { useState } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import QuranReader from '@/components/QuranReader';
import AIChat from '@/components/AIChat';
import Favorites from '@/components/Favorites';
import ErrorBoundary from '@/components/ErrorBoundary';
import ThemeToggle from '@/components/ThemeToggle';
import QuickSettings from '@/components/QuickSettings';
import SettingsPage from '@/components/SettingsPage';
import { BookOpen, Bot, Heart, Settings } from 'lucide-react';
import { Button } from '@/components/ui/Button';

type TabType = 'quran' | 'ai' | 'favorites' | 'settings';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('quran');

  const tabs = [
    { id: 'quran' as TabType, label: 'Al-Quran', icon: BookOpen },
    { id: 'ai' as TabType, label: 'AI Companion', icon: Bot },
    { id: 'favorites' as TabType, label: 'Favorit', icon: Heart },
    { id: 'settings' as TabType, label: 'Pengaturan', icon: Settings },
  ];

  return (
    <>
      <Head>
        <title>Nderes Quran - Baca dan Pahami Al-Quran</title>
        <meta name="description" content="Aplikasi web untuk membaca, mendengarkan, dan memahami Al-Quran dengan AI companion yang memberikan nasihat berdasarkan ayat-ayat suci." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="icon" href="/favicon-32x32.png" type="image/png" sizes="32x32" />
        <link rel="icon" href="/favicon-16x16.png" type="image/png" sizes="16x16" />
        <link rel="apple-touch-icon" href="/favicon-32x32.png" />
        <meta name="theme-color" content="#10b981" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col">
        <Toaster 
          position="top-right" 
          toastOptions={{
            duration: 4000,
            style: {
              background: 'var(--toast-bg, #fff)',
              color: 'var(--toast-color, #1f2937)',
              border: 'var(--toast-border, 2px solid #ef4444)',
              borderRadius: '12px',
              boxShadow: 'var(--toast-shadow, 0 10px 25px rgba(0, 0, 0, 0.1), 0 0 0 1px rgba(239, 68, 68, 0.1))',
              fontSize: '14px',
              fontWeight: '600',
              padding: '16px 20px',
              maxWidth: '400px',
            },
            error: {
              style: {
                background: 'var(--toast-error-bg, #fef2f2)',
                color: 'var(--toast-error-color, #dc2626)',
                border: 'var(--toast-error-border, 2px solid #fca5a5)',
                boxShadow: 'var(--toast-error-shadow, 0 10px 25px rgba(239, 68, 68, 0.15), 0 0 0 1px rgba(239, 68, 68, 0.1))',
              },
              iconTheme: {
                primary: 'var(--toast-error-icon-primary, #dc2626)',
                secondary: 'var(--toast-error-icon-secondary, #fef2f2)',
              },
            },
            success: {
              style: {
                background: 'var(--toast-success-bg, #f0fdf4)',
                color: 'var(--toast-success-color, #16a34a)',
                border: 'var(--toast-success-border, 2px solid #86efac)',
                boxShadow: 'var(--toast-success-shadow, 0 10px 25px rgba(34, 197, 94, 0.15), 0 0 0 1px rgba(34, 197, 94, 0.1))',
              },
              iconTheme: {
                primary: 'var(--toast-success-icon-primary, #16a34a)',
                secondary: 'var(--toast-success-icon-secondary, #f0fdf4)',
              },
            },
          }}
        />
        
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-transparent dark:bg-gray-900/50 shadow-sm border-b border-gray-200 dark:border-gray-700"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 dark:text-white font-semibold">Nderes Quran</h1>
                  <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Baca dan Pahami Al-Quran</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <nav className="hidden md:flex space-x-1">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <Button
                        key={tab.id}
                        variant={activeTab === tab.id ? 'primary' : 'ghost'}
                        onClick={() => setActiveTab(tab.id)}
                        className="flex items-center space-x-2"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{tab.label}</span>
                      </Button>
                    );
                  })}
                </nav>
                <div className="flex items-center space-x-2">
                  {/* <QuickSettings /> */}
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Mobile Navigation */}
        <div className="md:hidden bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
          <div className="flex">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 flex flex-col items-center py-3 px-2 ${
                    activeTab === tab.id
                      ? 'text-green-600 dark:text-green-400 border-b-2 border-green-600 dark:border-green-400'
                      : 'text-gray-600 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400'
                  }`}
                >
                  <Icon className="w-5 h-5 mb-1" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
          {/* Mobile Quick Settings */}
          <div className="px-4 py-2 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500 dark:text-gray-400">Pengaturan Cepat:</span>
              <div className="flex items-center space-x-2">
                <QuickSettings />
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
          <ErrorBoundary>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'quran' && <QuranReader />}
              {activeTab === 'ai' && <AIChat />}
              {activeTab === 'favorites' && <Favorites />}
              {activeTab === 'settings' && <SettingsPage />}
            </motion.div>
          </ErrorBoundary>
      </main>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-12"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="text-center text-gray-500 dark:text-gray-400 text-sm">
              <p>&copy; 2024 Nderes Quran. Dibuat dengan ❤️ untuk umat Islam.</p>
              <p className="mt-1">Data Al-Quran dari Quran.com API • AI powered by Google Gemini</p>
            </div>
          </div>
        </motion.footer>

    </div>
    </>
  );
};

export default Home;