import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'T. Srikanth',
      role: 'Student, MPC (IIT-JEE)',
      quote: '"Pinegrove Junior College helped me build strong conceptual clarity in Physics and Mathematics. The integrated IIT-JEE syllabus coaching meant I did not have to run around to external coaching classes. The professors are extremely approachable."',
      stars: 5,
      year: 'Batch of 2025',
    },
    {
      name: 'Mrs. Lakshmi Devi',
      role: 'Parent of Shruti (CEC Group)',
      quote: '"We are extremely proud of our daughter\'s progress at Pinegrove. The integrated CLAT preparation was stellar. The regular mock exams, study planners, and parent-teacher communication kept us fully involved and stress-free."',
      stars: 5,
      year: 'NALSAR Admission 2025',
    },
    {
      name: 'Aravind Krishnan',
      role: 'Student, BiPC (NEET)',
      quote: '"The biology laboratory and faculty are outstanding. Rote learning is discouraged here; we are trained to understand the core NCERT chapters deeply. The daily doubt-solving sessions helped me secure 680+ in NEET mocks."',
      stars: 5,
      year: 'Batch of 2025',
    },
    {
      name: 'Mr. Prasad Rao',
      role: 'Parent of Karthik (MPC Boarder)',
      quote: '"Living away from home in Hyderabad was a challenge, but the residential hostel facility at Pinegrove is exceptional. Balanced meals, supervised night study hours, and absolute safety gave us total peace of mind."',
      stars: 5,
      year: 'IIT Madras Admission',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-scroll carousel
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-24 bg-forest-soft/30 relative overflow-hidden">
      {/* Background shapes */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-forest/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-forest">Testimonials</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              What Students & Parents Say
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
          </div>
        </ScrollReveal>

        {/* Carousel Container */}
        <ScrollReveal direction="scale">
          <div className="relative bg-white rounded-3xl p-8 md:p-14 shadow-premium border border-forest-soft/30 min-h-[350px] flex flex-col justify-between">
            {/* Quote Icon */}
            <div className="absolute top-6 right-8 opacity-10 text-forest-dark">
              <Quote className="w-24 h-24" />
            </div>

            {/* Slide content */}
            <div className="relative z-10">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(reviews[currentIndex].stars)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="font-serif text-lg md:text-xl text-forest-dark/85 leading-relaxed mb-8 italic">
                {reviews[currentIndex].quote}
              </p>
            </div>

            {/* Reviewer Details */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-forest-soft/40 pt-6 mt-4 gap-4">
              <div>
                <h4 className="font-sans text-base font-bold text-forest-dark">
                  {reviews[currentIndex].name}
                </h4>
                <span className="text-xs text-forest-dark/50 font-medium uppercase tracking-wider">
                  {reviews[currentIndex].role}
                </span>
              </div>
              <span className="text-xs font-bold text-gold uppercase tracking-widest bg-gold/10 px-3.5 py-1.5 rounded-full border border-gold/25 w-fit">
                {reviews[currentIndex].year}
              </span>
            </div>

            {/* Navigation Controls */}
            <div className="flex justify-between items-center mt-10">
              {/* Indicators / Dots */}
              <div className="flex gap-2">
                {reviews.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 ${
                      currentIndex === idx ? 'w-8 bg-forest' : 'w-2.5 bg-forest-soft/80'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Prev/Next buttons */}
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-forest-soft/50 flex items-center justify-center text-forest hover:bg-forest hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-forest-soft/50 flex items-center justify-center text-forest hover:bg-forest hover:text-white transition-all duration-300 hover:scale-105 active:scale-95"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
export default Testimonials;
