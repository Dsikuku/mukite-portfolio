"use client";
import { Instagram, Mail, ArrowUp } from 'lucide-react';

export default function Footer({ onBookClick }: { onBookClick: () => void }) {
  
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-[#0a0a0a] text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* TOP SECTION: THE BIG CTA */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-10">
          <div className="max-w-xl">
            <h2 className="font-serif text-5xl md:text-7xl mb-6 italic tracking-tighter">
              Direct Inquiries
            </h2>
            <p className="text-gray-400 text-sm md:text-base uppercase tracking-widest leading-relaxed">
              Currently accepting editorial, runway, and commercial bookings in Toronto & worldwide.
            </p>
          </div>
          
          <button 
            onClick={onBookClick}
            className="group relative flex flex-col items-start"
          >
            <span className="text-xs uppercase tracking-[0.4em] text-gray-500 mb-2 group-hover:text-white transition-colors">
              Click to Book
            </span>
            <span className="font-sans text-xl md:text-2xl tracking-tighter border-b border-gray-800 pb-2 group-hover:border-white transition-all">
              +416 555 5555
            </span>
          </button>
        </div>

        {/* MIDDLE SECTION: NAV & SOCIALS */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-t border-gray-900 pt-12 mb-20">
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-600 mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm uppercase tracking-widest">
              <li><a href="#portfolio" className="hover:text-gray-400 transition">Portfolio</a></li>
              <li><a href="#stats" className="hover:text-gray-400 transition">Measurements</a></li>
              <li><button onClick={onBookClick} className="hover:text-gray-400 transition">Contact</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] text-gray-600 mb-6">Social</h4>
            <ul className="space-y-3 text-sm uppercase tracking-widest">
              <li><a href="https://instagram.com" className="flex items-center gap-2 hover:text-gray-400 transition"><Instagram size={14}/> Instagram</a></li>
              <li><a href="mailto:bookings@mukite.com" className="flex items-center gap-2 hover:text-gray-400 transition"><Mail size={14}/> Email</a></li>
            </ul>
          </div>

          <div className="col-span-2 flex flex-col items-end justify-end">
             <button 
              onClick={scrollToTop}
              className="p-4 border border-gray-800 rounded-full hover:bg-white hover:text-black transition-all duration-500 group"
             >
               <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform"/>
             </button>
          </div>
        </div>

        {/* BOTTOM SECTION: CREDITS */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.5em] text-gray-700">
          <span>Toronto, Ontario — Canada</span>
          <span className="mt-4 md:mt-0">© 2026 Mukite Wa Nameme. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}