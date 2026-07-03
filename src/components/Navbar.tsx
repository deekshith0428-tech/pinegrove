import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, GraduationCap } from 'lucide-react';
import RippleButton from './RippleButton';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Why Us', href: '#why-choose' },
    { label: 'Courses', href: '#courses' },
    { label: 'Facilities', href: '#facilities' },
    { label: 'Results', href: '#results' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Admissions', href: '#admissions' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offset = 80; // height of navbar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-md shadow-premium py-4 border-b border-white/20'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a 
          href="#" 
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-forest text-gold border border-gold/30 shadow-md group-hover:scale-105 transition-transform duration-300">
            <GraduationCap className="w-5.5 h-5.5" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold tracking-wide text-forest leading-none">
              PINEGROVE
            </span>
            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold leading-none mt-1">
              Junior College
            </span>
          </div>
        </a>

        {/* Desktop Nav Items */}
        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo(item.href);
              }}
              className="text-sm font-medium text-forest-dark/80 hover:text-forest transition-colors duration-200 relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-gold hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark transition-colors duration-200 mr-2"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>+91 98765 43210</span>
          </a>
          <RippleButton
            variant="primary"
            className="text-xs !px-5 !py-2.5"
            onClick={() => handleScrollTo('#admissions')}
          >
            Enquire Now
          </RippleButton>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-forest hover:text-forest-dark focus:outline-none z-50 p-2 rounded-lg bg-forest-soft/30 hover:bg-forest-soft/60 transition-colors duration-200"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Overlay */}
      <div
        className={`fixed inset-0 bg-premium-dark/40 backdrop-blur-xs transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 w-[280px] bg-white z-50 shadow-2xl p-6 flex flex-col justify-between transition-transform duration-500 ease-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div>
          {/* Mobile Crest header */}
          <div className="flex items-center gap-2 pb-6 border-b border-forest-soft mb-8">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-forest text-gold">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="font-serif text-lg font-bold text-forest">
              Pinegrove College
            </span>
          </div>

          {/* Links list */}
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollTo(item.href);
                }}
                className="text-base font-medium text-forest-dark/85 hover:text-forest hover:translate-x-1 transition-all duration-200 py-1"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* Drawer footer / contact */}
        <div className="flex flex-col gap-4 pt-6 border-t border-forest-soft">
          <a
            href="tel:+919876543210"
            className="flex items-center gap-2.5 text-sm font-semibold text-forest"
          >
            <Phone className="w-4 h-4 text-gold" />
            <span>+91 98765 43210</span>
          </a>
          <RippleButton
            variant="primary"
            className="w-full text-sm"
            onClick={() => handleScrollTo('#admissions')}
          >
            Enquire Now
          </RippleButton>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
