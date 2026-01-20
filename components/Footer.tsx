"use client";
import { Phone, Mail, Instagram } from 'lucide-react';

// This line is the key fix: defining the "Props"
export default function Footer({ onBookClick }: { onBookClick: () => void }) {
  return (
    <footer className="bg-brand-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h3 className="font-serif text-4xl mb-6 italic">Let's Work Together</h3>
          <p className="text-gray-400 max-w-sm mb-8">
            Available for editorial, commercial, and runway bookings in Toronto and worldwide.
          </p>
          
          <div className="space-y-4">
            {/* We change the 'href' to a button action or keep it as tel, 
                but we trigger the popup on click */}
            <button 
              onClick={onBookClick}
              className="flex items-center gap-3 hover:text-gray-300 transition text-left"
            >
              <Phone size={18} />
              <span className="tracking-wider">+49 555 555 555...</span>
            </button>
            
            <a href="mailto:bookings@mukite.com" className="flex items-center gap-3 hover:text-gray-300 transition">
              <Mail size={18} />
              <span className="tracking-wider">bookings@mukite.com</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between items-end">
          <div className="flex gap-6">
            <a href="#" className="hover:opacity-50 transition"><Instagram /></a>
          </div>
          <p className="text-[10px] uppercase tracking-widest text-gray-600 mt-12 md:mt-0">
            © 2026 MUKITE WA NAMEME. REPRESENTED IN TORONTO.
          </p>
        </div>
      </div>
    </footer>
  );
}