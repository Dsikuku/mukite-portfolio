"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone } from 'lucide-react';

export default function BookingModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }}
            className="bg-white w-full max-w-md p-8 relative shadow-2xl"
          >
            <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-black">
              <X size={24} />
            </button>
            
            <h3 className="font-serif text-3xl mb-2">Secure Booking</h3>
            <p className="text-sm text-gray-500 mb-8 uppercase tracking-widest">Mukite Wa Nameme</p>

            <div className="space-y-6">
              <a 
                href="tel:+495555555555555555" 
                className="flex items-center justify-center gap-3 bg-black text-white py-4 rounded-none hover:bg-gray-900 transition tracking-widest text-sm"
              >
                <Phone size={18} /> CALL DIRECTLY
              </a>
              
              <div className="relative border-t border-gray-100 pt-6">
                <p className="text-center text-[10px] text-gray-400 uppercase tracking-[0.2em]">or request via email</p>
                {/* Simple form fields here... */}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}