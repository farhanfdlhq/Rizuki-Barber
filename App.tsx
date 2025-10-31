import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Location from './components/Location';
import BookingForm from './components/BookingForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white dark:bg-[#111111] text-gray-800 dark:text-gray-300 font-sans transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <Services />
        <Pricing />
        <Gallery />
        <Testimonials />
        <Location />
        <BookingForm />
      </main>
      <Footer />
    </div>
  );
};

export default App;