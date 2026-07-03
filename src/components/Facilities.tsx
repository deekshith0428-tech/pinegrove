import React from 'react';
import { 
  Laptop, Presentation, Bus, Shield, HeartPulse, UtensilsCrossed 
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Import images
import classroomImg from '../assets/classroom.jpg';
import libraryImg from '../assets/library.jpg';
import scienceLabImg from '../assets/science_lab.jpg';
import sportsImg from '../assets/sports.jpg';
import hostelImg from '../assets/hostel.jpg';

export const Facilities: React.FC = () => {
  const featuredFacilities = [
    {
      image: classroomImg,
      title: 'Smart Classrooms',
      tag: 'Digital Learning',
      desc: 'Air-conditioned digital spaces with interactive screens, high-end audio systems, and ergonomic seating.',
    },
    {
      image: scienceLabImg,
      title: 'Science Laboratories',
      tag: 'Hands-on Science',
      desc: 'Separate, state-of-the-art labs for Physics, Chemistry, and Biology designed for board and competitive experiment modules.',
    },
    {
      image: libraryImg,
      title: 'Academic Library',
      tag: 'Resource Center',
      desc: 'Silent research zones holding a vast collection of text, reference books, monthly science journals, and competitive guides.',
    },
    {
      image: hostelImg,
      title: 'Boarding & Hostel',
      tag: 'Safe Residency',
      desc: 'Clean, secure residences for boys and girls with strict safety protocols, study supervisor hours, and high-quality food.',
    },
    {
      image: sportsImg,
      title: 'Sports Fields & Courts',
      tag: 'Physical Health',
      desc: 'Dedicated spaces for outdoor games like cricket, basketball, volleyball, alongside indoor game setups.',
    },
  ];

  const standardFacilities = [
    {
      icon: <Laptop className="w-5 h-5 text-gold" />,
      title: 'Computer Lab & Test Center',
      desc: 'Equipped with computer systems for computer education, mock examinations, and academic research.',
    },
    {
      icon: <Presentation className="w-5 h-5 text-forest" />,
      title: 'A/C Seminar Hall',
      desc: 'Modern conference space for career counseling, faculty orientations, and student guest lectures.',
    },
    {
      icon: <Bus className="w-5 h-5 text-gold" />,
      title: 'GPS-Tracked Transport',
      desc: 'Safe, punctual college buses connecting Gandipet to Hyderabad suburbs under warden supervision.',
    },
    {
      icon: <Shield className="w-5 h-5 text-forest" />,
      title: '24/7 CCTV & Security',
      desc: 'Campus boundary and common areas monitored around the clock with security guards at all gates.',
    },
    {
      icon: <HeartPulse className="w-5 h-5 text-gold" />,
      title: 'Medical Room & Care',
      desc: 'Dedicated dispensary with first-aid equipment, primary care, and quick medical emergency responses.',
    },
    {
      icon: <UtensilsCrossed className="w-5 h-5 text-forest" />,
      title: 'Hygienic Cafeteria',
      desc: 'Serves fresh, nutritious meals, healthy snacks, and beverages to students under strict sanitary conditions.',
    },
  ];

  return (
    <section id="facilities" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-gold-soft/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-forest">Campus Facilities</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              World-Class Campus Infrastructure
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              We provide a supportive, secure, and modern learning ecosystem designed to promote both intellectual and physical growth.
            </p>
          </div>
        </ScrollReveal>

        {/* Featured Facilities (Masonry-like flex grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {featuredFacilities.map((facility, idx) => (
            <ScrollReveal 
              key={idx} 
              direction="up" 
              delay={idx * 0.08}
              className={idx === 3 || idx === 4 ? 'md:col-span-1 lg:col-span-1' : ''}
            >
              <div className="group relative h-[360px] rounded-3xl overflow-hidden shadow-premium hover:shadow-premium-hover hover:-translate-y-1.5 transition-all duration-500 border border-forest-soft/10">
                {/* Background image */}
                <img 
                  src={facility.image} 
                  alt={facility.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/80 to-transparent opacity-90 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold bg-gold/15 border border-gold/30 px-3 py-1 rounded-full w-fit mb-3">
                    {facility.tag}
                  </span>
                  <h3 className="font-serif text-2xl font-bold mb-2">
                    {facility.title}
                  </h3>
                  <p className="text-white/70 text-xs md:text-sm leading-relaxed font-light">
                    {facility.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Standard Facilities Grid */}
        <ScrollReveal direction="up">
          <div className="bg-forest-soft/30 rounded-3xl p-8 md:p-12 border border-forest-soft">
            <h3 className="font-serif text-xl md:text-2xl font-bold text-forest-dark text-center mb-10">
              Essential Support Amenities
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {standardFacilities.map((facility, idx) => (
                <div 
                  key={idx} 
                  className="flex gap-4 p-4 hover:bg-white/50 rounded-xl transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center shrink-0 shadow-md">
                    {facility.icon}
                  </div>
                  <div>
                    <h4 className="font-sans text-sm font-bold text-forest-dark mb-1">
                      {facility.title}
                    </h4>
                    <p className="text-forest-dark/65 text-xs leading-relaxed font-light">
                      {facility.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
export default Facilities;
