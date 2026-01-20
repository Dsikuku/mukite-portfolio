"use client";
import Masonry from 'react-masonry-css';
import { motion } from 'framer-motion';

const photos = [
  { id: 1, src: '/portfolio/edit-1.jpg', type: 'Editorial', size: 'tall' },
  { id: 2, src: '/portfolio/comm-1.jpg', type: 'Commercial', size: 'short' },
  { id: 3, src: '/portfolio/edit-2.jpg', type: 'Editorial', size: 'medium' },
  // Add more image paths here...
];

export default function Gallery() {
  // Define how many columns based on screen width
  const breakpointColumns = {
    default: 3,
    1100: 3,
    700: 2,
    500: 1
  };

  return (
    <section id="portfolio" className="py-20 px-4 md:px-10 bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-sm uppercase tracking-[0.3em] text-gray-400 mb-12">Portfolio Selection</h2>
        
        <Masonry
          breakpointCols={breakpointColumns}
          className="flex animate-fade-in w-auto gap-4"
          columnClassName="bg-clip-padding"
        >
          {photos.map((photo) => (
            <motion.div 
              key={photo.id}
              whileHover={{ scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="mb-4 overflow-hidden bg-gray-100 cursor-pointer group relative"
            >
              <img 
                src={photo.src} 
                alt={photo.type} 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
              />
              {/* Subtle Overlay on Hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-xs uppercase tracking-widest">{photo.type}</span>
              </div>
            </motion.div>
          ))}
        </Masonry>
      </div>
    </section>
  );
}