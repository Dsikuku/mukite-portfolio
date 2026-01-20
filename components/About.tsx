"use client";
import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Professional Portrait */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative aspect-[3/4] overflow-hidden bg-brand-gray"
        >
          <img 
            src="/about-portrait.jpg" 
            alt="Mukite Wa Nameme Portrait"
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Right Side: Narrative */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="font-serif text-5xl md:text-7xl mb-8 italic tracking-tighter">
            The Story
          </h2>
          
          <div className="space-y-6 text-brand-black/80 font-sans leading-relaxed tracking-wide">
            <p className="text-lg font-medium text-brand-black">
              Mukite Wa Nameme is a Toronto-based model known for a versatile look that bridges high-fashion editorial and contemporary commercial appeal.
            </p>
            <p>
              With a focus on movement and storytelling, Mukite has collaborated with leading photographers across Canada to create imagery that is both striking and authentic.
            </p>
            <p>
              Represented in Toronto, Mukite is available for travel and international bookings, bringing a professional, disciplined, and creative energy to every set.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100 flex gap-12">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-1">Based In</p>
              <p className="text-sm uppercase tracking-widest">Toronto, ON</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-1">Specialties</p>
              <p className="text-sm uppercase tracking-widest">Editorial / Runway</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}