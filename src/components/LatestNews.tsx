import React, { useState } from 'react';
import { Calendar, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import RippleButton from './RippleButton';

export const LatestNews: React.FC = () => {
  const allNews = [
    {
      tag: 'Admissions',
      date: 'July 01, 2026',
      title: 'Intermediate Admissions Open for 2026-27 Session',
      desc: 'Applications are officially open for MPC, BiPC, MEC, and CEC groups. Complete your online enquiry form today or visit the campus to schedule academic counselling.',
      featured: true,
    },
    {
      tag: 'Scholarships',
      date: 'June 25, 2026',
      title: 'Pinegrove Merit-Scholarship Criteria & Applications',
      desc: 'We are pleased to announce scholarships for high-achievers. Students securing 95% or higher in Class 10 (SSC/CBSE/ICSE) are eligible for tuition fee concessions.',
      featured: false,
    },
    {
      tag: 'Board Exams',
      date: 'June 18, 2026',
      title: 'State Intermediate Board Exam Schedules Released',
      desc: 'The Board of Intermediate Education (BIE) has released the tentative academic schedules and dates. Access the detailed schedule from our downloads center.',
      featured: false,
    },
    {
      tag: 'Results',
      date: 'May 30, 2026',
      title: 'Pinegrove Secures 98% Pass Rate in Board Results',
      desc: 'Our class of 2025 results are out! Pinegrove Junior College records a 98% overall pass percentage, with over 120 students scoring above 980 marks in MPC/BiPC.',
      featured: false,
    },
    {
      tag: 'Events',
      date: 'April 12, 2026',
      title: "Annual Day Celebrations 'Prerana 2026' Highlights",
      desc: 'A spectacular evening showcasing theater, classical dance, and musical recitals by students at the Gandipet Auditorium, with prominent educationists in attendance.',
      featured: false,
    },
    {
      tag: 'Sports',
      date: 'March 20, 2026',
      title: 'Pinegrove Lifts the Inter-College Cricket Championship',
      desc: 'Our senior cricket team emerged victorious, securing the gold medal at the Hyderabad Inter-Junior College Sports Meet held at Gachibowli Stadium.',
      featured: false,
    },
    {
      tag: 'Science Fair',
      date: 'Feb 15, 2026',
      title: 'Annual Science Fair: Physics, Chemistry & Biology Models',
      desc: 'Students demonstrated working models representing biological cellular pathways, organic chemical synthesis, and physical electromagnetic principles to regional scientists.',
      featured: false,
    },
  ];

  const [showAll, setShowAll] = useState(false);

  const displayedNews = showAll ? allNews : allNews.slice(0, 3);

  return (
    <section className="py-24 bg-forest-soft/30 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-forest font-semibold">Announcements</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Latest News & Events
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              Stay updated with the latest academic announcements, achievements, campus events, and scheduling updates.
            </p>
          </div>
        </ScrollReveal>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {displayedNews.map((news, idx) => (
            <ScrollReveal key={idx} direction="up" delay={idx * 0.05}>
              <div 
                className={`bg-white rounded-3xl p-8 border border-forest-soft/20 shadow-premium hover:shadow-premium-hover hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between h-full relative ${
                  news.featured ? 'border-l-4 border-l-gold md:col-span-2 lg:col-span-1 bg-gold-soft/10' : ''
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4 text-xs font-semibold text-forest-dark/50">
                    <span className="flex items-center gap-1.5 uppercase font-bold text-gold-dark">
                      <Tag className="w-3.5 h-3.5 text-gold" />
                      {news.tag}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-forest/40" />
                      {news.date}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-forest-dark mb-4 hover:text-forest transition-colors duration-200">
                    {news.title}
                  </h3>
                  
                  <p className="text-forest-dark/70 text-xs md:text-sm leading-relaxed mb-6 font-light">
                    {news.desc}
                  </p>
                </div>

                <button 
                  onClick={() => alert(`Full article for "${news.title}" will be updated soon!`)}
                  className="text-xs font-bold text-forest hover:text-forest-dark flex items-center gap-1 border-t border-forest-soft/50 pt-4 w-full text-left"
                >
                  Read Full Article &rarr;
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* View All Button */}
        <ScrollReveal direction="up" className="flex justify-center mt-6">
          <RippleButton
            variant="secondary"
            onClick={() => setShowAll(!showAll)}
            className="flex items-center gap-2 text-sm font-semibold !px-6 !py-3 bg-white"
          >
            {showAll ? (
              <>
                <span>Show Less News</span>
                <ChevronUp className="w-4 h-4 text-gold" />
              </>
            ) : (
              <>
                <span>View All News & Events</span>
                <ChevronDown className="w-4 h-4 text-gold" />
              </>
            )}
          </RippleButton>
        </ScrollReveal>
      </div>
    </section>
  );
};
export default LatestNews;
