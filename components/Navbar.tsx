"use client";
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar({ onBookClick }: { onBookClick: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-[80] transition-all duration-500 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Brand/Logo */}
        <a href="#" className={`font-serif text-xl tracking-tighter transition-colors ${
          isScrolled ? 'text-black' : 'text-white'
        }`}>
          M.W.N
        </a>

        {/* Navigation Links */}
        <div className={`flex gap-8 text-[10px] uppercase tracking-[0.3em] font-sans transition-colors ${
          isScrolled ? 'text-black' : 'text-white'
        }`}>
          <a href="#about" className="hover:opacity-50 transition">About</a>
          <a href="#portfolio" className="hover:opacity-50 transition">Portfolio</a>
          <a href="#stats" className="hover:opacity-50 transition">Stats</a>
          <button onClick={onBookClick} className="font-bold hover:opacity-50 transition">
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
}