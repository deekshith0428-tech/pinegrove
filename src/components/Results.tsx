import React, { useEffect, useState, useRef } from 'react';
import { Award, Trophy, CheckCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Custom Counter hook/component
const CounterItem: React.FC<{ endValue: number; suffix?: string; duration?: number }> = ({ 
  endValue, 
  suffix = '', 
  duration = 2000 
}) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let start = 0;
    const stepTime = Math.max(Math.floor(duration / endValue), 15);
    const timer = setInterval(() => {
      start += 1;
      if (start >= endValue) {
        setCount(endValue);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [hasStarted, endValue, duration]);

  return (
    <div ref={elementRef} className="text-4xl md:text-5xl font-extrabold text-forest font-sans tracking-tight mb-2">
      {count}
      {suffix}
    </div>
  );
};

export const Results: React.FC = () => {
  const counters = [
    { value: 500, suffix: '+', label: 'Students' },
    { value: 50, suffix: '+', label: 'Expert Faculty' },
    { value: 98, suffix: '%', label: 'Pass Percentage' },
    { value: 34, suffix: '+', label: 'State Rankers' },
    { value: 15, suffix: '+', label: 'Years of Excellence' },
  ];

  const toppers = [
    {
      name: 'Ananya Rao',
      stream: 'MPC (Integrated IIT-JEE)',
      achievement: 'IIT-JEE Adv AIR 142 | State Rank 4',
      score: '992/1000 Boards',
      badge: 'JEE Topper',
    },
    {
      name: 'T. Rahul Reddy',
      stream: 'BiPC (Integrated NEET)',
      achievement: 'NEET Marks 705/720 | State Rank 12',
      score: '988/1000 Boards',
      badge: 'NEET Topper',
    },
    {
      name: 'Siddharth Jain',
      stream: 'MEC (Integrated CA)',
      achievement: 'CA Foundation cleared on 1st Attempt',
      score: '982/1000 Boards',
      badge: 'CA Topper',
    },
    {
      name: 'K. Shruti Sen',
      stream: 'CEC (Integrated CLAT)',
      achievement: 'CLAT AIR 84 | NALSAR Hyderabad',
      score: '976/1000 Boards',
      badge: 'Law Topper',
    },
  ];

  return (
    <section id="results" className="py-24 bg-forest-soft/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-forest">Our Legacy</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Academic Milestones & Achievements
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              Year after year, Pinegrove students consistently secure state-level ranks and gain entries into top-tier medical, engineering, law, and business colleges in the country.
            </p>
          </div>
        </ScrollReveal>

        {/* Counter Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 mb-20 text-center">
          {counters.map((item, idx) => (
            <ScrollReveal key={idx} direction="scale" delay={idx * 0.08}>
              <div className="bg-white rounded-2xl p-6 shadow-premium border border-forest-soft/20 flex flex-col justify-center items-center h-full">
                <CounterItem endValue={item.value} suffix={item.suffix} />
                <span className="text-xs uppercase tracking-wider text-forest-dark/60 font-semibold">
                  {item.label}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* High-achieving student grid */}
        <ScrollReveal direction="up">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-premium border border-forest-soft/20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-forest-soft/50">
              <div>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-forest-dark">
                  Class of 2025 Board & Competitive Toppers
                </h3>
                <p className="text-forest-dark/60 text-xs md:text-sm mt-1">
                  Celebrating students who made us proud with outstanding ranks in national and state examinations.
                </p>
              </div>
              <div className="flex items-center gap-2 mt-4 md:mt-0 text-xs font-semibold text-gold bg-gold/10 border border-gold/30 px-4 py-2 rounded-full">
                <Award className="w-4 h-4" />
                <span>State Ranks Certified</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {toppers.map((topper, idx) => (
                <div 
                  key={idx}
                  className="group bg-forest-soft/20 border border-forest-soft/30 hover:border-gold/30 rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-forest/10 text-forest rounded-full border border-forest/20">
                        {topper.badge}
                      </span>
                      <Trophy className="w-4.5 h-4.5 text-gold" />
                    </div>
                    
                    <h4 className="font-serif text-lg font-bold text-forest-dark mb-1">
                      {topper.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-gold-dark block mb-3 uppercase">
                      {topper.stream}
                    </span>
                    
                    <ul className="space-y-2 mt-4 pt-4 border-t border-forest-soft/40 text-xs text-forest-dark/75">
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-forest shrink-0" />
                        <span>{topper.achievement}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle className="w-3.5 h-3.5 text-forest shrink-0" />
                        <span>{topper.score}</span>
                      </li>
                    </ul>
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
export default Results;
