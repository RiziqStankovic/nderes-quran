import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, RotateCcw, Repeat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AudioControlsProps {
  isPlaying: boolean;
  currentVerse: number;
  totalVerses: number;
  surahName: string;
  onPlayPause: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onStop: () => void;
  onToggleAutoPlay: () => void;
  isVisible: boolean;
  isAutoPlaying: boolean;
}

const AudioControls: React.FC<AudioControlsProps> = ({
  isPlaying,
  currentVerse,
  totalVerses,
  surahName,
  onPlayPause,
  onPrevious,
  onNext,
  onStop,
  onToggleAutoPlay,
  isVisible,
  isAutoPlaying
}) => {
  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50"
      >
        <motion.div 
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 p-4 min-w-[320px] max-w-[500px]"
          whileHover={{ 
            scale: 1.02,
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)"
          }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 20 
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-3">
            <motion.div 
              className="flex items-center space-x-2"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
            >
              <motion.div
                whileHover={{ 
                  rotate: [0, -10, 10, 0],
                  scale: 1.1
                }}
                transition={{ 
                  type: "spring", 
                  stiffness: 400, 
                  damping: 17,
                  rotate: { duration: 0.5 }
                }}
              >
                <Volume2 className="w-5 h-5 text-green-600 dark:text-green-400" />
              </motion.div>
              <div>
                <motion.h3 
                  className="font-semibold text-gray-900 dark:text-white text-sm"
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  {surahName}
                </motion.h3>
                <motion.p 
                  className="text-xs text-gray-500 dark:text-gray-400"
                  whileHover={{ x: 2 }}
                  transition={{ type: "spring", stiffness: 400, damping: 17 }}
                >
                  Ayat {currentVerse} dari {totalVerses}
                </motion.p>
              </div>
            </motion.div>
            <motion.button
              onClick={onStop}
              whileHover={{ 
                scale: 1.2, 
                rotate: 90,
                backgroundColor: "rgba(239, 68, 68, 0.1)"
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 
              }}
              className="text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors p-1 rounded-full"
            >
              ✕
            </motion.button>
          </div>

          {/* Progress Bar */}
          <motion.div 
            className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
          >
            <motion.div 
              className="bg-green-600 dark:bg-green-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentVerse / totalVerses) * 100}%` }}
              whileHover={{ 
                boxShadow: "0 0 20px rgba(34, 197, 94, 0.5)",
                scaleY: 1.2
              }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 
              }}
            />
          </motion.div>

          {/* Auto Play Toggle */}
          <div className="flex justify-center mb-4">
            <motion.button
              onClick={onToggleAutoPlay}
              whileHover={{ 
                scale: 1.05,
                boxShadow: isAutoPlaying 
                  ? "0 8px 25px rgba(34, 197, 94, 0.3)"
                  : "0 8px 25px rgba(107, 114, 128, 0.3)"
              }}
              whileTap={{ scale: 0.95 }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 
              }}
              className={`flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                isAutoPlaying
                  ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 border border-green-300 dark:border-green-700'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600'
              }`}
            >
              <motion.div
                whileHover={{ rotate: isAutoPlaying ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {isAutoPlaying ? (
                  <Repeat className="w-4 h-4" />
                ) : (
                  <RotateCcw className="w-4 h-4" />
                )}
              </motion.div>
              <span>
                {isAutoPlaying ? 'Auto Play ON' : 'Auto Play OFF'}
              </span>
            </motion.button>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center space-x-4">
            <motion.button
              onClick={onPrevious}
              disabled={currentVerse <= 1}
              whileHover={{ 
                scale: 1.1, 
                rotate: -5,
                boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
              }}
              whileTap={{ 
                scale: 0.95,
                rotate: 0
              }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 
              }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <motion.div
                whileHover={{ x: -2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <SkipBack className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </motion.div>
            </motion.button>

            <motion.button
              onClick={onPlayPause}
              whileHover={{ 
                scale: 1.15, 
                boxShadow: "0 12px 35px rgba(34, 197, 94, 0.4)",
                rotate: [0, -2, 2, 0]
              }}
              whileTap={{ 
                scale: 0.9,
                rotate: 0
              }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17,
                rotate: { duration: 0.3 }
              }}
              className="p-3 rounded-full bg-green-600 dark:bg-green-500 hover:bg-green-700 dark:hover:bg-green-600 text-white shadow-lg"
            >
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                {isPlaying ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Pause className="w-6 h-6" />
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Play className="w-6 h-6 ml-0.5" />
                  </motion.div>
                )}
              </motion.div>
            </motion.button>

            <motion.button
              onClick={onNext}
              disabled={currentVerse >= totalVerses}
              whileHover={{ 
                scale: 1.1, 
                rotate: 5,
                boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
              }}
              whileTap={{ 
                scale: 0.95,
                rotate: 0
              }}
              transition={{ 
                type: "spring", 
                stiffness: 400, 
                damping: 17 
              }}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <motion.div
                whileHover={{ x: 2 }}
                transition={{ type: "spring", stiffness: 400, damping: 17 }}
              >
                <SkipForward className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </motion.div>
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AudioControls;
