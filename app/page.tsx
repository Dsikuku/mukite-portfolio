"use client";

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero'; 
import About from '../components/About';
import Gallery from '../components/Gallery';
import Stats from '../components/Stats';
import Footer from '../components/Footer';
import BookingModal from '../components/BookingModal';
import CompCard from '../components/CompCard';

export default function Home() {
  // Logic to control the "Book Now" popup
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    // 'scroll-smooth' allows the browser to glide between sections
    <main className="relative min-h-screen bg-white scroll-smooth">
      <Navbar onBookClick={() => setIsBookingOpen(true)} />
      
      {/* 1. Hero Section: We pass the function to open the modal */}
      <Hero onBookClick={() => setIsBookingOpen(true)} />

      {/* 2 About Section: Brief intro about the model */}
      <About />

      {/* 3. Gallery Section: The Masonry Grid */}
      <Gallery />

      {/* 4. Comp Card Section: Downloadable comp card */}
      <CompCard />

      {/* 5. Stats Section: The Model's measurements */}
      <Stats />

      {/* 6. Footer Section: Contact info and final CTA */}
      <Footer onBookClick={() => setIsBookingOpen(true)} />

      {/* 7. The Popup (Modal): Hidden by default */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
      
    </main>
  );
}