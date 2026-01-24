"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';    

const photos = [
  { id: 1, src: '/portfolio/edit-1.jpg', type: 'Editorial' },
  { id: 2, src: '/portfolio/comm-1.jpg', type: 'Commercial' },
  { id: 3, src: '/portfolio/edit-2.jpg', type: 'Editorial' },
  { id: 4, src: '/portfolio/photo-1.jpg', type: 'Editorial' },
  { id: 5, src: '/portfolio/photo-2.jpg', type: 'Commercial' },
  { id: 6, src: '/portfolio/photo-3.jpg', type: 'Editorial' },
  { id: 7, src: '/portfolio/photo-4.jpg', type: 'Commercial' },
  { id: 8, src: '/portfolio/photo-5.jpg', type: 'Editorial' },
  { id: 9, src: '/portfolio/photo-6.jpg', type: 'Commercial' },
];

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selectedPhoto, setSelectedPhoto] = useState<null | number>(null);

  const filteredPhotos = filter === 'All' 
    ? photos 
    : photos.filter(p => p.type === filter);

  const currentIdx = filteredPhotos.findIndex(p => p.id === selectedPhoto);

  const nextPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const nextIdx = (currentIdx + 1) % filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[nextIdx].id);
  };

  const prevPhoto = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const prevIdx = (currentIdx - 1 + filteredPhotos.length) % filteredPhotos.length;
    setSelectedPhoto(filteredPhotos[prevIdx].id);
  };

  // 1. Scroll Lock Effect
  useEffect(() => {
    if (selectedPhoto !== null) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [selectedPhoto]);

  // 2. Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto === null) return;
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto, currentIdx]);

  return (
    <section id="portfolio" className="py-24 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-5xl md:text-7xl italic tracking-tighter mb-4">Portfolio</h2>
            <p className="text-[10px] uppercase tracking-[0.4em] text-gray-400 font-sans">Selected Works 2024-2026</p>
          </div>

          <div className="flex gap-8 text-[10px] uppercase tracking-[0.3em] font-sans">
            {['All', 'Editorial', 'Commercial'].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`transition-all pb-1 border-b-2 ${
                  filter === cat ? 'border-black text-black' : 'border-transparent text-gray-400 hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode='popLayout'>
            {filteredPhotos.map((photo) => (
              <motion.div 
                layout
                key={photo.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedPhoto(photo.id)}
                className="aspect-[3/4] relative overflow-hidden bg-gray-100 cursor-pointer group"
              >
                <img 
                  src={photo.src} 
                  alt={photo.type} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-white text-[10px] uppercase tracking-[0.4em] border border-white/40 px-4 py-2 mb-2">
                    Enlarge
                  </span>
                  <span className="text-white/60 text-[8px] uppercase tracking-widest font-sans">{photo.type}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // Increased z-index to stay above Navbar (9999)
            className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            style={{ paddingTop: 'env(safe-area-inset-top)' }}
          >
            <div className="absolute inset-0" onClick={() => setSelectedPhoto(null)} />

            {/* Close Button - Boosted Z-index and Safe Area spacing */}
            <button 
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-6 right-6 md:top-10 md:right-10 text-white hover:text-gray-300 transition-colors"
              style={{ zIndex: 10010, marginTop: 'env(safe-area-inset-top)' }}
            >
              <X size={32} strokeWidth={1} />
            </button>

            {/* Nav Buttons - Boosted Z-index */}
            <button 
              onClick={prevPhoto} 
              className="absolute left-4 md:left-10 text-white/50 hover:text-white transition-colors"
              style={{ zIndex: 10010 }}
            >
              <ChevronLeft size={48} strokeWidth={1} />
            </button>

            <button 
              onClick={nextPhoto} 
              className="absolute right-4 md:right-10 text-white/50 hover:text-white transition-colors"
              style={{ zIndex: 10010 }}
            >
              <ChevronRight size={48} strokeWidth={1} />
            </button>

            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              key={selectedPhoto}
              className="relative max-w-5xl max-h-[75vh] w-full h-full flex flex-col items-center justify-center"
              style={{ zIndex: 10005 }}
            >
              <motion.img 
                src={filteredPhotos[currentIdx]?.src} 
                className="max-w-full max-h-full object-contain shadow-2xl cursor-grab active:cursor-grabbing" 
                alt="Selected model work"
                // --- SWIPE LOGIC START ---
                drag="x" 
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={(_e, { offset, velocity }) => {
                  // Check swipe distance (offset) or speed (velocity)
                  const swipe = offset.x;
                  if (swipe < -100 || velocity.x < -500) {
                    nextPhoto();
                  } else if (swipe > 100 || velocity.x > 500) {
                    prevPhoto();
                  }
                }}
                // --- SWIPE LOGIC END ---
              />
              <p className="mt-8 text-white/40 text-[10px] uppercase tracking-[0.5em] font-sans select-none">
                {filteredPhotos[currentIdx]?.type} — {currentIdx + 1} / {filteredPhotos.length}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}