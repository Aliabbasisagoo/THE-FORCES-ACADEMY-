import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Courses } from '@/components/sections/Courses';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { FAQ } from '@/components/sections/FAQ';
import { Contact } from '@/components/sections/Contact';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppFloating } from '@/components/ui/WhatsAppFloating';

export default function Home() {
  return (
    <main className="min-h-screen font-body selection:bg-accent selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Courses />
      <WhyChooseUs />
      {/* 
        Remaining sections like Facilities, Gallery, Blog, and Testimonials 
        can be expanded from here following the same premium military aesthetic.
      */}
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppFloating />
    </main>
  );
}