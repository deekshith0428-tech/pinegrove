import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

export const Footer: React.FC = () => {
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

  return (
    <footer className="bg-forest-dark text-white pt-20 pb-10 relative overflow-hidden">
      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div>
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="flex items-center gap-2.5 mb-6 group"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-forest text-gold border border-gold/30">
                <GraduationCap className="w-5.5 h-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-wide text-white leading-none">
                  PINEGROVE
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-gold leading-none mt-1">
                  Junior College
                </span>
              </div>
            </a>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              A premium intermediate education institute dedicated to nurturing academic excellence, conceptual clarity, and competitive readiness in Gandipet, Hyderabad.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest-dark transition-all duration-300" aria-label="Facebook">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest-dark transition-all duration-300" aria-label="Instagram">
                <svg className="w-4 h-4 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest-dark transition-all duration-300" aria-label="Twitter">
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-gold hover:text-forest-dark transition-all duration-300" aria-label="WhatsApp">
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'About Institution', href: '#about' },
                { label: 'Courses Offered', href: '#courses' },
                { label: 'Campus Facilities', href: '#facilities' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Admissions Info', href: '#admissions' },
                { label: 'FAQs', href: '#faq' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleScrollTo(link.href);
                    }}
                    className="text-white/60 hover:text-gold hover:translate-x-1.5 transition-all duration-200 inline-block text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Academic Courses */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2">
              Programs Offered
            </h3>
            <ul className="flex flex-col gap-3 text-white/60 text-sm">
              <li>
                <span className="font-semibold text-white/80">MPC Group</span>
                <span className="block text-xs text-white/40">Maths, Physics, Chemistry + IIT-JEE / EAPCET</span>
              </li>
              <li>
                <span className="font-semibold text-white/80">BiPC Group</span>
                <span className="block text-xs text-white/40">Biology, Physics, Chemistry + NEET / AIIMS</span>
              </li>
              <li>
                <span className="font-semibold text-white/80">MEC Group</span>
                <span className="block text-xs text-white/40">Maths, Economics, Commerce + CA Foundation</span>
              </li>
              <li>
                <span className="font-semibold text-white/80">CEC Group</span>
                <span className="block text-xs text-white/40">Civics, Economics, Commerce + CLAT / Law / UPSC</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg font-bold text-white mb-6 tracking-wide border-b border-white/10 pb-2">
              Campus Location
            </h3>
            <ul className="flex flex-col gap-4 text-white/60 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>Gandipet Road, near Ocean Park, Gandipet, Hyderabad, Telangana 500075</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <a href="tel:+919876543210" className="hover:text-gold transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <a href="mailto:admissions@pinegrove.edu.in" className="hover:text-gold transition-colors">
                  admissions@pinegrove.edu.in
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-sm text-white/40">
          <p>© {new Date().getFullYear()} Pinegrove Junior College. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
