'use client';

import React, { useState } from 'react';
import { getWordTranslation, hasTranslation } from '@/lib/wordTranslations';

interface ArabicTextWithTooltipProps {
  text: string;
  className?: string;
}

const ArabicTextWithTooltip: React.FC<ArabicTextWithTooltipProps> = ({ text, className = '' }) => {
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [showTooltip, setShowTooltip] = useState(false);

  // Split Arabic text into words
  const words = text.split(/\s+/).filter(word => word.trim() !== '');

  const handleMouseEnter = (word: string, event: React.MouseEvent) => {
    const rect = event.currentTarget.getBoundingClientRect();
    
    setTooltipPosition({
      x: rect.left + rect.width / 2,
      y: rect.top - 10
    });
    setHoveredWord(word);
    setShowTooltip(true);
    console.log('Hovering word:', word, 'Translation:', getWordTranslation(word));
  };

  const handleMouseLeave = () => {
    setShowTooltip(false);
    setHoveredWord(null);
  };

  return (
    <>
      <div className={`text-right leading-loose font-arabic text-2xl ${className}`}>
        {words.map((word, index) => {
          const cleanWord = word.replace(/[^\u0600-\u06FF]/g, ''); // Remove non-Arabic characters
          const translation = getWordTranslation(word);
          const hasTrans = hasTranslation(word);
          
          console.log('Word:', word, 'Clean:', cleanWord, 'Has translation:', hasTrans, 'Translation:', translation);
          
          return (
            <span
              key={index}
              className={`inline-block transition-all duration-200 ${
                hasTrans 
                  ? 'cursor-pointer hover:text-green-400 hover:bg-green-200 dark:hover:bg-green-800 px-2 py-1 rounded-md hover:scale-105 hover:shadow-md' 
                  : ''
              }`}
              onMouseEnter={(e) => {
                console.log('Mouse enter on word:', cleanWord);
                if (hasTrans) {
                  handleMouseEnter(cleanWord, e);
                }
              }}
              onMouseLeave={handleMouseLeave}
              title={translation || ''}
            >
              {word}
              {index < words.length - 1 && ' '}
            </span>
          );
        })}
      </div>

      {showTooltip && hoveredWord && getWordTranslation(hoveredWord) && (
        <div
          className="fixed z-50 pointer-events-none"
          style={{
            left: tooltipPosition.x,
            top: tooltipPosition.y,
            transform: 'translateX(-50%)'
          }}
        >
          <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-3 rounded-lg shadow-2xl border border-gray-200 dark:border-gray-600 text-sm font-bold whitespace-nowrap">
            {getWordTranslation(hoveredWord)}
            <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white dark:border-t-gray-800"></div>
          </div>
        </div>
      )}
    </>
  );
};

export default ArabicTextWithTooltip;
