import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import Workflow from '@/components/sections/Workflow';
import About from '@/components/sections/About';
import Footer from '@/components/layout/Footer';

export default function Home() {
  return (
    <>
      {/* Navigation Header */}
      <Navbar />

      <main className="flex-1 bg-black">
        {/* Hero Banner Area */}
        <Hero />

        {/* Core Product Features Grid */}
        <Features />

        {/* Visual Pipeline Mapping */}
        <Workflow />

        {/* Organization Core Values & Mission */}
        <About />
      </main>

      {/* Global Page Footer */}
      <Footer />
    </>
  );
}
