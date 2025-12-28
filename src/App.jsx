import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import HowToOrder from './components/HowToOrder';
import Location from './components/Location';
import Footer from './components/Footer';
import FloatingWA from './components/FloatingWA';

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-gray-800 dark:text-gray-100 font-sans transition-colors duration-300">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <HowToOrder />
      <Location />
      <Footer />
      <FloatingWA />
    </div>
  );
}

export default App;
