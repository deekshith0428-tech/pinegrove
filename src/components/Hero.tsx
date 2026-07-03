import React from 'react';
import { MapPin, ArrowRight, Download } from 'lucide-react';
import RippleButton from './RippleButton';
import heroCampus from '../assets/hero_campus.jpg';

export const Hero: React.FC = () => {
  const handleScrollTo = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const stats = [
    { value: '500+', label: 'Enrolled Students' },
    { value: '50+', label: 'Expert Faculty Members' },
    { value: '98%', label: 'Pass Percentage' },
    { value: '15+', label: 'Years of Legacy' }
  ];

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Image with Dark Green Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroCampus}
          alt="Pinegrove College Campus"
          className="w-full h-full object-cover object-center scale-105 animate-[zoom_20s_infinite_alternate]"
        />
        {/* Cinematic dark green gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-forest-dark via-forest-dark/90 to-forest-dark/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col justify-between h-full pt-12">
        <div className="max-w-3xl mb-12">
          {/* Location Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/15 backdrop-blur-md border border-gold/30 text-gold mb-6 animate-pulse">
            <MapPin className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest font-semibold">Gandipet, Hyderabad</span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Pinegrove <br className="hidden md:block" />
            <span className="text-gold">Junior College</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-2xl text-white/80 font-light mb-8 max-w-xl leading-relaxed">
            Empowering Young Minds.<br />
            Building Bright Futures.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <RippleButton
              variant="gold"
              onClick={() => handleScrollTo('#admissions')}
              className="flex items-center gap-2 !px-7 !py-4 shadow-gold-glow"
            >
              Apply Now
              <ArrowRight className="w-4 h-4" />
            </RippleButton>
            
            <RippleButton
              variant="secondary"
              onClick={() => handleScrollTo('#admissions')}
              className="!bg-white/10 !text-white !border-white/20 hover:!bg-white/20 !px-7 !py-4"
            >
              Enquire Now
            </RippleButton>

            <a
              href="#"
              download
              className="flex items-center gap-2 bg-transparent text-white/90 border border-white/15 px-7 py-4 rounded-full font-semibold transition-all duration-300 hover:bg-white/5 active:scale-95 text-sm"
              onClick={(e) => {
                e.preventDefault();
                alert('Brochure download initiated successfully!');
              }}
            >
              <Download className="w-4 h-4 text-gold" />
              Download Brochure
            </a>
          </div>
        </div>

        {/* Floating statistics grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="glass-card hover:border-gold/30 hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300 rounded-2xl p-6 md:p-8 flex flex-col justify-center border-l-4 border-l-gold"
            >
              <span className="text-3xl md:text-4xl font-extrabold text-forest font-sans tracking-tight mb-1">
                {stat.value}
              </span>
              <span className="text-xs uppercase tracking-wider text-forest-dark/60 font-semibold">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      
      {/* Zoom Animation stylesheet */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes zoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.08); }
        }
      `}} />
    </section>
  );
};
export default Hero;
