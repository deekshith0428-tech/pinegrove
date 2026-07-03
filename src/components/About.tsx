import React from 'react';
import { Target, Compass, Award, UserCheck } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const About: React.FC = () => {
  const cards = [
    {
      icon: <Target className="w-8 h-8 text-gold" />,
      title: 'Our Vision',
      subtitle: 'Nurturing Global Thinkers',
      content: 'To be a premier center of excellence in intermediate education, empowering students to succeed in competitive academic environments while fostering ethical leadership and analytical mindset.',
      borderColor: 'hover:border-gold/30',
    },
    {
      icon: <Compass className="w-8 h-8 text-forest" />,
      title: 'Our Mission',
      subtitle: 'Concept-Based Pedagogy',
      content: 'Delivering robust conceptual learning, continuous evaluation, and dedicated mentorship, equipping students to excel in national-level examinations like JEE, NEET, CLAT, and CA Foundation.',
      borderColor: 'hover:border-forest/30',
    },
    {
      icon: <Award className="w-8 h-8 text-gold" />,
      title: "Chairman's Message",
      subtitle: "Sri. K. Raghava Rao",
      content: '"At Pinegrove, education is a journey of discovery and dedication. We go beyond rote learning, focusing on building strong foundations and analytical depth that prepare our students for competitive milestones."',
      signature: 'K. Raghava Rao',
      borderColor: 'hover:border-gold/30',
    },
    {
      icon: <UserCheck className="w-8 h-8 text-forest" />,
      title: "Principal's Message",
      subtitle: "Dr. M. Sunitha",
      content: '"Intermediate education is a crucial bridge to professional careers. Our highly experienced faculty and integrated coaching modules ensure every student receives targeted preparation and support to excel."',
      signature: 'Dr. M. Sunitha',
      borderColor: 'hover:border-forest/30',
    },
  ];

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-forest-soft/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-gold-soft/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">About Our College</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Inspiring Academic Excellence
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              Pinegrove Junior College is Hyderabad's premier destination for intermediate studies. Located in the serene surroundings of Gandipet, we offer a focused academic ecosystem designed to shape future doctors, engineers, lawyers, and chartered accountants.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cards.map((card, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
              <div 
                className={`glass-card h-full p-8 md:p-10 rounded-3xl border-t-4 border-t-forest/80 flex flex-col justify-between transition-all duration-300 hover:shadow-premium-hover hover:-translate-y-1.5 border border-forest-soft/30 ${card.borderColor}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-forest-soft flex items-center justify-center">
                      {card.icon}
                    </div>
                    {card.signature && (
                      <span className="font-serif italic text-forest-dark/40 text-sm select-none">
                        {card.signature}
                      </span>
                    )}
                  </div>
                  
                  <h3 className="font-serif text-2xl font-bold text-forest-dark mb-1">
                    {card.title}
                  </h3>
                  <span className="text-xs uppercase tracking-wider text-gold font-semibold mb-4 block">
                    {card.subtitle}
                  </span>
                  <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed font-light">
                    {card.content}
                  </p>
                </div>
                
                {card.signature && (
                  <div className="mt-6 pt-4 border-t border-forest-soft/40 flex justify-between items-center text-xs text-forest-dark/50">
                    <span className="font-semibold uppercase tracking-wider">Pinegrove Administration</span>
                    <span className="font-serif font-bold italic text-gold">{card.signature}</span>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
export default About;
