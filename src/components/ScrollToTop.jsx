import React, { useState, useEffect } from 'react';
import { FiArrowUp } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      
      setScrollProgress(scroll);

      if (totalScroll > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 50 }}
          className="fixed bottom-8 right-8 z-50 flex items-center justify-center cursor-pointer group"
          onClick={scrollToTop}
        >
          <div className="absolute inset-0 rounded-full border-2 border-gray-300 dark:border-grayDark" />
          <svg className="absolute inset-0 w-12 h-12 -rotate-90 transform">
            <circle
              cx="24"
              cy="24"
              r="22"
              fill="none"
              stroke="#00F0FF"
              strokeWidth="2"
              strokeDasharray="138"
              strokeDashoffset={138 - (138 * scrollProgress)}
              className="transition-all duration-300 ease-out"
            />
          </svg>
          <div className="w-12 h-12 bg-white dark:bg-grayDark rounded-full flex items-center justify-center text-darker dark:text-neon shadow-lg group-hover:bg-neon group-hover:text-black transition-colors duration-300">
            <FiArrowUp size={24} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;