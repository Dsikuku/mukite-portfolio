"use client";
import { Download, Printer } from 'lucide-react';

export default function CompCard() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="compcard" className="py-24 px-4 bg-brand-gray print:bg-white print:p-0">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-end mb-8 print:hidden">
          <div>
            <h2 className="font-serif text-4xl italic tracking-tighter">Digital Comp Card</h2>
            <p className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mt-2">Professional Profile</p>
          </div>
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 bg-black text-white px-6 py-3 text-[10px] uppercase tracking-widest hover:bg-gray-800 transition"
          >
            <Printer size={14} /> Print / Save PDF
          </button>
        </div>

        {/* THE CARD STRUCTURE */}
        <div className="bg-white p-8 shadow-xl print:shadow-none print:p-0 border border-gray-100 flex flex-col md:flex-row gap-8 min-h-[600px]">
          
          {/* Main Image (Portrait) */}
          <div className="w-full md:w-1/2 aspect-[3/4] bg-gray-200 overflow-hidden">
            <img 
              src="/comp-card-main.jpg" 
              alt="Mukite Wa Nameme Headshot" 
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details & Secondary Image */}
          <div className="w-full md:w-1/2 flex flex-col justify-between">
            <div className="mb-8">
              <h1 className="font-serif text-5xl tracking-tighter mb-2 italic">Mukite Wa Nameme</h1>
              <p className="text-[10px] uppercase tracking-[0.5em] text-gray-400">Model Portfolio</p>
            </div>

            <div className="grid grid-cols-2 gap-y-6 gap-x-4 border-y border-gray-100 py-8 my-8">
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Height</p>
                <p className="text-sm font-medium tracking-widest">185 CM / 6'1"</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Chest</p>
                <p className="text-sm font-medium tracking-widest">96 CM / 38"</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Waist</p>
                <p className="text-sm font-medium tracking-widest">76 CM / 30"</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Eyes</p>
                <p className="text-sm font-medium tracking-widest">BROWN</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Hair</p>
                <p className="text-sm font-medium tracking-widest">BLACK</p>
              </div>
              <div className="space-y-1">
                <p className="text-[9px] uppercase tracking-widest text-gray-400">Shoes</p>
                <p className="text-sm font-medium tracking-widest">44 EU / 10.5 US</p>
              </div>
            </div>

            <div className="aspect-square bg-gray-100 overflow-hidden">
              <img 
                src="/comp-card-body.jpg" 
                alt="Full Body Shot" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="mt-8 text-[9px] uppercase tracking-[0.4em] text-center text-gray-400">
              Toronto — Ontario — Canada
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}