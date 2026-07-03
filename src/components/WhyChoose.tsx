import React from 'react';
import { 
  Users, Target, Tv, FlaskConical, Laptop, BookOpen, 
  Home, ShieldCheck, Trophy, Bus, Compass, CloudLightning 
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const WhyChoose: React.FC = () => {
  const features = [
    {
      icon: <Users className="w-6 h-6 text-forest" />,
      title: 'Experienced Faculty',
      desc: 'Learn from highly qualified educators with decades of combined experience in board exams and competitive test preparation.',
    },
    {
      icon: <Target className="w-6 h-6 text-gold" />,
      title: 'Integrated Coaching',
      desc: 'Seamless preparation for IIT-JEE, NEET, CLAT, EAPCET, and CA Foundation alongside board syllabus.',
    },
    {
      icon: <Tv className="w-6 h-6 text-forest" />,
      title: 'Digital Classrooms',
      desc: 'Smart classrooms equipped with interactive displays, audio-visual systems, and 3D visual learning aids.',
    },
    {
      icon: <FlaskConical className="w-6 h-6 text-gold" />,
      title: 'Science Laboratories',
      desc: 'State-of-the-art physics, chemistry, and biology labs designed for hands-on conceptual learning and experimentation.',
    },
    {
      icon: <Laptop className="w-6 h-6 text-forest" />,
      title: 'Computer Lab',
      desc: 'A modern computer center dedicated to online mock examinations, digital research, and computer education.',
    },
    {
      icon: <BookOpen className="w-6 h-6 text-gold" />,
      title: 'Academic Library',
      desc: 'Access thousands of textbooks, competitive exam reference materials, journals, and a peaceful reading environment.',
    },
    {
      icon: <Home className="w-6 h-6 text-forest" />,
      title: 'Hostel Facility',
      desc: 'Separate safe hostels for boys and girls with study hours, nutritious food, laundry, and round-the-clock warden care.',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-gold" />,
      title: 'Safe Campus',
      desc: 'A secure learning environment with active biometric access control, 24/7 campus security guards, and full CCTV coverage.',
    },
    {
      icon: <Trophy className="w-6 h-6 text-forest" />,
      title: 'Sports & Recreation',
      desc: 'Promoting physical fitness through spacious sports grounds for cricket, basketball, volleyball, and indoor games.',
    },
    {
      icon: <Bus className="w-6 h-6 text-gold" />,
      title: 'Transport Routes',
      desc: 'A fleet of safe, air-conditioned buses covering all major residential neighborhoods in Hyderabad.',
    },
    {
      icon: <Compass className="w-6 h-6 text-forest" />,
      title: 'Career Guidance',
      desc: 'One-on-one expert mentorship helping students choose optimal academic paths, college choices, and career profiles.',
    },
    {
      icon: <CloudLightning className="w-6 h-6 text-gold" />,
      title: 'Digital Learning',
      desc: 'A dedicated student portal with access to recorded lectures, online practice test engines, and performance metrics.',
    },
  ];

  return (
    <section id="why-choose" className="py-24 bg-forest-soft/30 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-forest/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-forest">Pinegrove Advantage</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Why Choose Pinegrove?
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              We offer a uniquely structured academic framework that balances intermediate board curriculums with rigorous competitive coaching, supported by world-class amenities.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.05}>
              <div 
                className="group bg-white border border-forest-soft/20 rounded-2xl p-6 md:p-8 hover:border-gold/30 shadow-premium hover:shadow-premium-hover hover:-translate-y-1 transition-all duration-300 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-forest-soft flex items-center justify-center shrink-0 group-hover:bg-forest/10 transition-colors duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-sans text-lg font-bold text-forest-dark mb-2 group-hover:text-forest transition-colors duration-200">
                    {feature.title}
                  </h3>
                  <p className="text-forest-dark/65 text-sm leading-relaxed font-light">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default WhyChoose;
