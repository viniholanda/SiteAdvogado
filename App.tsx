import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import PracticeAreas from './components/PracticeAreas';
import Testimonials from './components/Testimonials';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative">
      <Navbar />
      <main>
        <Hero />
        <About />
        <PracticeAreas />
        <Testimonials />
        <Team />
        <Contact />
      </main>
      <Footer />
      
      {/* Sticky Mobile FAB */}
      <a 
        href="#contact" 
        className="md:hidden fixed bottom-6 right-6 bg-primary text-background-dark p-4 rounded-full shadow-lg z-50 hover:scale-110 transition-transform flex items-center justify-center"
      >
        <span className="material-symbols-outlined">chat</span>
      </a>
    </div>
  );
}

export default App;