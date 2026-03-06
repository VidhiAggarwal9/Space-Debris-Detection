import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navigation } from './components/Navigation';
import { StarField } from './components/StarField';
import { HomePage } from './components/pages/HomePage';
import { FeaturesPage } from './components/pages/FeaturesPage';
import { HowItWorksPage } from './components/pages/HowItWorksPage';
import PrototypePage from './components/pages/PrototypePage';
import { ResearchPage } from './components/pages/ResearchPage';
import { ContactPage } from './components/pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const pages = {
    home: HomePage,
    features: FeaturesPage,
    'how-it-works': HowItWorksPage,
    prototype: PrototypePage,
    research: ResearchPage,
    contact: ContactPage,
  };

  const CurrentPageComponent = pages[currentPage] || HomePage;

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      <StarField />
      
      <div className="relative z-10">
        <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
        
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ 
              duration: 0.5, 
              ease: [0.25, 0.25, 0, 1],
              staggerChildren: 0.1 
            }}
            className="pt-20"
          >
            <CurrentPageComponent onPageChange={setCurrentPage} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}