import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

// Import components
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhyChoose from './components/WhyChoose';
import Courses from './components/Courses';
import Facilities from './components/Facilities';
import Results from './components/Results';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Admissions from './components/Admissions';
import LatestNews from './components/LatestNews';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';

export const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="min-h-screen flex flex-col justify-between"
        >
          {/* Header Navigation */}
          <Navbar />

          {/* Main Layout Sections */}
          <main className="flex-grow">
            <Hero />
            <About />
            <WhyChoose />
            <Courses />
            <Facilities />
            <Results />
            <Gallery />
            <Testimonials />
            <Admissions />
            <LatestNews />
            <FAQ />
            <Contact />
          </main>

          {/* Site Footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
};

export default App;
