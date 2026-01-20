"use client";
import { ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero({ onBookClick }: { onBookClick: () => void }) {
  return (
    <section className="pt-20 relative h-screen w-full overflow-hidden flex items-center justify-center bg-black">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/20 z-10" /> 
        <img 
          src="/hero-image.jpg" 
          alt="Mukite Wa Nameme"
          className="w-full h-full object-cover opacity-90"
        />
      </div>

      {/* Branding & CTA */}
      <div className="relative z-20 text-center text-white px-4">
        <motion.h1 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-6xl md:text-9xl font-serif italic tracking-tighter mb-4"
        >
          Mukite Wa Nameme
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs md:text-sm font-sans uppercase tracking-[0.5em] mb-12 opacity-80"
        >
          Editorial & Commercial — Toronto
        </motion.p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onBookClick}
          className="border border-white px-8 py-3 uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-colors duration-500"
        >
          Book Now
        </motion.button>
      </div>

      {/* Scroll Hint */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 animate-bounce opacity-30">
        <ArrowDown size={20} color="white" />
      </div>
    </section>
  );
}