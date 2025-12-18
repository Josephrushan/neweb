
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const BackButton: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Hide the back button on the homepage
  const isHome = location.pathname === '/';

  return (
    <AnimatePresence>
      {!isHome && (
        <motion.button
          onClick={() => navigate(-1)}
          className="fixed bottom-6 left-6 md:bottom-10 md:left-10 z-50 flex items-center justify-center w-16 h-16 rounded-full border border-white/20 text-white mix-blend-difference hover:bg-white/20 transition-colors focus:outline-none cursor-pointer backdrop-blur-sm"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.5 }}
          aria-label="Go Back"
        >
          <ArrowLeft className="w-6 h-6" />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackButton;
