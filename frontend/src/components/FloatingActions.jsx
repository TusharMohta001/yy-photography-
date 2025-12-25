import React, { useState } from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { contactInfo } from '../mock';

const FloatingActions = () => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Hi, I would like to inquire about your photography services.');
    window.open(`https://wa.me/91${contactInfo.phone.replace(/\s/g, '')}?text=${message}`, '_blank');
  };

  const handlePhoneClick = () => {
    window.location.href = `tel:${contactInfo.phone}`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3">
      {/* Action Buttons */}
      {isExpanded && (
        <>
          <motion.button
            initial={{ opacity: 0, scale: 0, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0, x: 20 }}
            transition={{ duration: 0.2 }}
            onClick={handleWhatsAppClick}
            className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all flex items-center space-x-2 group"
            aria-label="WhatsApp"
          >
            <MessageCircle size={24} />
            <span className="hidden group-hover:inline-block text-sm font-medium pr-2">WhatsApp</span>
          </motion.button>

          <motion.button
            initial={{ opacity: 0, scale: 0, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0, x: 20 }}
            transition={{ duration: 0.2, delay: 0.1 }}
            onClick={handlePhoneClick}
            className="bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-full shadow-lg transition-all flex items-center space-x-2 group"
            aria-label="Call"
          >
            <Phone size={24} />
            <span className="hidden group-hover:inline-block text-sm font-medium pr-2">Call Now</span>
          </motion.button>
        </>
      )}

      {/* Main Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="bg-black hover:bg-gray-800 text-white p-5 rounded-full shadow-2xl transition-all"
        style={{ boxShadow: '0 10px 40px rgba(0,0,0,0.3)' }}
      >
        {isExpanded ? (
          <motion.div
            initial={{ rotate: 0 }}
            animate={{ rotate: 45 }}
            transition={{ duration: 0.2 }}
          >
            <Phone size={28} />
          </motion.div>
        ) : (
          <Phone size={28} />
        )}
      </motion.button>
    </div>
  );
};

export default FloatingActions;