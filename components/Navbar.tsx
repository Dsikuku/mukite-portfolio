"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Comp Card', href: '#compcard' },
    { name: 'Motion', href: '#stats' }, 
  ];

  return (
    <nav 
      className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 shadow-sm"
      style={{ 
        zIndex: 9999, 
        paddingTop: 'env(safe-area-inset-top)',
        height: 'calc(80px + env(safe-area-inset-top))'
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="#" className="font-serif text-xl tracking-tighter text-black relative z-[110]">
          MUKITE <span className="italic text-gray-400">WA</span> NAMEME
        </a>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-black transition font-sans"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onBookClick}
            className="bg-black text-white px-6 py-2 text-[10px] uppercase tracking-widest hover:bg-gray-800 transition font-sans"
          >
            Book Now
          </button>
        </div>

        <button 
          className="md:hidden text-black p-2 relative z-[110]"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[100] flex flex-col h-screen w-screen"
            style={{ paddingTop: 'calc(80px + env(safe-area-inset-top))' }}
          >
            <div className="flex-1 flex flex-col justify-center px-10">
              <div className="space-y-8">
                {navLinks.map((link, i) => (
                  <motion.a 
                    key={link.name}
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    className="block font-serif text-5xl italic tracking-tighter border-b border-gray-100 pb-4 text-black"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}