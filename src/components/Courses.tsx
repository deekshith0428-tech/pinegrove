import React, { useState } from 'react';
import { BookOpen, GraduationCap, ChevronRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const Courses: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'groups' | 'coaching'>('groups');

  const groups = [
    {
      code: 'MPC',
      name: 'Mathematics, Physics, Chemistry',
      subjects: ['Mathematics (IA & IB)', 'Physics (Theory & Practical)', 'Chemistry (Theory & Practical)', 'English & Language (Sanskrit/Telugu/Hindi)'],
      coaching: ['IIT-JEE (Mains & Advanced)', 'EAPCET (Engineering)', 'BITSAT', 'National Olympiads'],
      color: 'border-l-4 border-l-forest',
      badgeBg: 'bg-forest/10 text-forest',
    },
    {
      code: 'BiPC',
      name: 'Biology, Physics, Chemistry',
      subjects: ['Botany (Theory & Practical)', 'Zoology (Theory & Practical)', 'Physics (Theory & Practical)', 'Chemistry (Theory & Practical)', 'English & Language'],
      coaching: ['NEET-UG', 'AIIMS / JIPMER Prep', 'EAPCET (Agriculture & Medical)', 'Olympiads'],
      color: 'border-l-4 border-l-gold',
      badgeBg: 'bg-gold/15 text-gold-dark',
    },
    {
      code: 'MEC',
      name: 'Mathematics, Economics, Commerce',
      subjects: ['Mathematics (IA & IB)', 'Economics', 'Commerce & Accountancy', 'Civics (as optional)', 'English & Language'],
      coaching: ['CA Foundation', 'CPT (Common Proficiency Test)', 'CMA Foundation', 'IPM / BBA Entrances'],
      color: 'border-l-4 border-l-forest',
      badgeBg: 'bg-forest/10 text-forest',
    },
    {
      code: 'CEC',
      name: 'Civics, Economics, Commerce',
      subjects: ['Civics (Political Science)', 'Economics', 'Commerce & Accountancy', 'English & Language'],
      coaching: ['CLAT (Common Law Admission Test)', 'UPSC Civil Services Foundation', 'State Law Entrances', 'Hotel Management Entrances'],
      color: 'border-l-4 border-l-gold',
      badgeBg: 'bg-gold/15 text-gold-dark',
    },
  ];

  const coachingTracks = [
    {
      title: 'IIT-JEE & EAPCET Coaching',
      description: 'Integrated engineering competitive coaching offering conceptual lectures, daily practice problems (DPPs), and weekly mock exams with advanced analytics.',
      highlights: ['Conceptual Chemistry tricks', 'Advanced Physics problem solving', 'High-level Mathematics techniques', 'EAPCET mock simulations'],
    },
    {
      title: 'NEET & AIIMS Preparation',
      description: 'Intense medical preparation focusing on NCERT biology core, analytical physics problem-solving, and chemical reaction mechanisms.',
      highlights: ['Daily biology diagram practice', 'Conceptual physics modules', 'Chemistry formula drills', 'NEET simulator test series'],
    },
    {
      title: 'CA & CLAT Foundations',
      description: 'Specially designed foundation batches preparing MEC/CEC students for professional accounting and law entrance exams.',
      highlights: ['Quantitative aptitude and logic', 'Commerce & Accountancy core', 'Legal reasoning and GK modules', 'CA mock series'],
    },
  ];

  const batches = [
    {
      name: 'Foundation Batch',
      duration: '2 Years (Integrated)',
      eligibility: 'Class 10 completed',
      focus: 'Starts from fundamental school topics, building upwards to advanced competitive concepts alongside intermediate board prep.',
    },
    {
      name: 'Long Term Batch',
      duration: '1 Year (Intensive)',
      eligibility: 'Class 12 completed',
      focus: 'Rigorous year-long preparation program for students repeating or focusing entirely on securing high ranks in JEE/NEET.',
    },
    {
      name: 'Crash Course Batch',
      duration: '45-60 Days (Fast-Track)',
      eligibility: 'Class 12 appeared',
      focus: 'Commences immediately after Board examinations. Rapid syllabus revisions, formula recaps, and mock test drills.',
    },
  ];

  return (
    <section id="courses" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-forest-soft/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-gold-soft/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Academic Streams</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Programs and Courses Offered
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              We offer comprehensive Board-approved intermediate curriculum integrated with premium competitive training modules tailored to student career paths.
            </p>

            {/* Premium Selector Tabs */}
            <div className="inline-flex p-1 bg-forest-soft/40 rounded-full mt-8 border border-forest-soft">
              <button
                onClick={() => setActiveTab('groups')}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'groups'
                    ? 'bg-forest text-white shadow-md'
                    : 'text-forest hover:text-forest-dark bg-transparent'
                }`}
              >
                Intermediate Groups
              </button>
              <button
                onClick={() => setActiveTab('coaching')}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  activeTab === 'coaching'
                    ? 'bg-forest text-white shadow-md'
                    : 'text-forest hover:text-forest-dark bg-transparent'
                }`}
              >
                Competitive Coaching
              </button>
            </div>
          </div>
        </ScrollReveal>

        {activeTab === 'groups' ? (
          /* Intermediate Groups Layout */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {groups.map((group, idx) => (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                <div 
                  className={`bg-white rounded-3xl p-8 shadow-premium border border-forest-soft/20 hover:border-gold/30 hover:shadow-premium-hover transition-all duration-300 flex flex-col justify-between h-full ${group.color}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-4 py-1.5 rounded-full text-sm font-extrabold tracking-wider ${group.badgeBg}`}>
                        {group.code} Group
                      </span>
                      <BookOpen className="w-5 h-5 text-forest/40" />
                    </div>
                    
                    <h3 className="font-serif text-xl font-bold text-forest-dark mb-4">
                      {group.name}
                    </h3>
                    
                    <div className="space-y-6">
                      {/* Subjects */}
                      <div>
                        <span className="text-xs uppercase tracking-wider font-bold text-forest/80 mb-2.5 block">
                          Syllabus Subjects
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-forest-dark/70">
                          {group.subjects.map((sub, sIdx) => (
                            <li key={sIdx} className="flex items-start gap-2">
                              <ChevronRight className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                              <span>{sub}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Integrated Coaching */}
                      <div>
                        <span className="text-xs uppercase tracking-wider font-bold text-gold-dark mb-2.5 block">
                          Integrated Competitive Coachings
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {group.coaching.map((coach, cIdx) => (
                            <span 
                              key={cIdx} 
                              className="text-xs px-3 py-1.5 bg-forest-soft/40 border border-forest-soft text-forest font-medium rounded-lg"
                            >
                              {coach}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          /* Competitive Coaching & Batches Layout */
          <div className="space-y-16">
            {/* Tracks */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {coachingTracks.map((track, idx) => (
                <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                  <div className="bg-white rounded-2xl p-8 border border-forest-soft/20 shadow-premium hover:shadow-premium-hover transition-all duration-300 h-full flex flex-col justify-between">
                    <div>
                      <div className="w-12 h-12 rounded-xl bg-forest-soft flex items-center justify-center text-forest mb-6">
                        <GraduationCap className="w-6 h-6" />
                      </div>
                      <h3 className="font-serif text-lg font-bold text-forest-dark mb-3">
                        {track.title}
                      </h3>
                      <p className="text-forest-dark/70 text-sm leading-relaxed mb-6">
                        {track.description}
                      </p>
                    </div>
                    
                    <ul className="space-y-2 border-t border-forest-soft pt-4">
                      {track.highlights.map((highlight, hIdx) => (
                        <li key={hIdx} className="flex items-center gap-2 text-xs font-semibold text-forest-dark/80">
                          <CheckCircle2 className="w-4 h-4 text-gold shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Batches Table/Timeline */}
            <div className="bg-forest-dark rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
              
              <ScrollReveal direction="up">
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-center text-white mb-2">
                  Available Batches & Admissions
                </h3>
                <p className="text-center text-white/60 text-sm max-w-xl mx-auto mb-10">
                  Select the program batch that best fits your academic status and preparation readiness.
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                {batches.map((batch, idx) => (
                  <ScrollReveal key={idx} direction="up" delay={idx * 0.1}>
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-4">
                          <h4 className="font-sans text-lg font-bold text-gold">
                            {batch.name}
                          </h4>
                          <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-1 bg-gold/20 text-gold rounded-full border border-gold/30">
                            {batch.duration}
                          </span>
                        </div>
                        <p className="text-white/70 text-sm leading-relaxed mb-6 font-light">
                          {batch.focus}
                        </p>
                      </div>
                      <div className="border-t border-white/10 pt-4 text-xs text-white/50">
                        <span className="font-semibold uppercase tracking-wider block mb-1">Target Eligibility</span>
                        <span className="text-white/80 font-bold">{batch.eligibility}</span>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
export default Courses;
