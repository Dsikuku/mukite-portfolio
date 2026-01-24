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
    { name: 'Motion', href: '#reel' }, 
  ];

  return (
    /* FIX: Added bg-background/80 and text-foreground to adapt to dark mode */
    <nav className="fixed w-full z-[100] bg-background/80 backdrop-blur-md border-b border-foreground/10 h-20 flex items-center transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
        
        {/* Logo - Uses text-foreground implicitly from parent or explicitly here */}
        <a href="#" className="font-serif text-xl tracking-tighter hover:opacity-50 transition relative z-[110] text-foreground">
          MUKITE <span className="italic text-gray-400">WA</span> NAMEME
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-[10px] uppercase tracking-[0.3em] text-foreground/60 hover:text-foreground transition font-sans"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={onBookClick}
            /* Button flips to white bg / black text in dark mode for high contrast */
            className="bg-foreground text-background px-6 py-2 text-[10px] uppercase tracking-widest hover:opacity-80 transition font-sans"
          >
            Book Now
          </button>
        </div>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden text-foreground p-2 relative z-[110]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          {isOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            /* FIX: bg-background ensures the menu turns black in dark mode */
            className="fixed inset-0 bg-background z-[100] md:hidden flex flex-col h-[100svh] w-screen overflow-hidden"
            style={{
              paddingTop: 'calc(env(safe-area-inset-top) + 2rem)',
              paddingBottom: 'env(safe-area-inset-bottom)',
            }}
          >
            <div className="h-20 shrink-0" />

            <div className="flex-1 flex flex-col justify-center px-10">
              <div className="space-y-6">
                {navLinks.map((link, i) => (
                  <motion.a 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setIsOpen(false)}
                    /* FIX: text-foreground ensures text turns white in dark mode */
                    className="block font-serif text-4xl italic tracking-tighter border-b border-foreground/10 pb-2 text-foreground"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>

            <div className="p-10 pb-12 shrink-0">
              <motion.button 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onClick={() => { onBookClick(); setIsOpen(false); }}
                className="bg-foreground text-background w-full py-4 text-[10px] uppercase tracking-[0.4em] font-sans"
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