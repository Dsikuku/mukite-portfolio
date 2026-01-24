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
    <nav className="fixed w-full z-[100] bg-white/90 backdrop-blur-md border-b border-gray-100 h-20 flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        
        {/* Logo */}
        <a href="#" className="font-serif text-xl tracking-tighter hover:opacity-50 transition relative z-[110] text-black">
          MUKITE <span className="italic text-gray-400">WA</span> NAMEME
        </a>

        {/* Desktop Links */}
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

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden text-black p-2 relative z-[110]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-[100] md:hidden flex flex-col h-[100svh] w-screen overflow-hidden"
          >
            {/* Safe Area Spacer to push content below the notch */}
            <div className="h-24 shrink-0" style={{ marginTop: 'env(safe-area-inset-top)' }} />

            <div className="flex-1 flex flex-col justify-center px-10">
              <div className="space-y-8">
                {navLinks.map((link, i) => (
                  <motion.a 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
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

            <div className="p-10 pb-12 shrink-0" style={{ marginBottom: 'env(safe-area-inset-bottom)' }}>
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => { onBookClick(); setIsOpen(false); }}
                className="bg-black text-white w-full py-5 text-[10px] uppercase tracking-[0.4em] font-sans"
              >
                Book Now
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}