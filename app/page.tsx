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
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
      {/* Navbar is outside main so it's always at the top window level */}
      <Navbar onBookClick={() => setIsBookingOpen(true)} />
      
      <main className="relative min-h-screen bg-white">
        <Hero onBookClick={() => setIsBookingOpen(true)} />
        <About />
        <Gallery />
        <CompCard />
        <Stats />
        <Footer onBookClick={() => setIsBookingOpen(true)} />
      </main>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </>
  );
}