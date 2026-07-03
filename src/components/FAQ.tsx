import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from './ScrollReveal';

export const FAQ: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs = [
    {
      q: 'What is the eligibility criteria for Intermediate admissions?',
      a: 'Candidates must have successfully passed their Class 10 (SSC, CBSE, ICSE, or equivalent) board examinations. Admission to our integrated competitive batches (IIT-JEE & NEET) may require a screening test or minimum GPA standards in Mathematics and Science.',
    },
    {
      q: 'Are hostel facilities available on campus?',
      a: 'Yes. Pinegrove Junior College offers separate premium residential hostels for boys and girls. Facilities include spacious rooms, clean study desks, 24/7 security wardens, compulsory evening study hours, and hygienic dining services providing balanced nutritious meals.',
    },
    {
      q: 'What transport routes do the college buses cover in Hyderabad?',
      a: 'Our transport network operates safe AC buses covering major corridors of Hyderabad, including Gachibowli, Madhapur, Mehdipatnam, Kukatpally, Jubilee Hills, Manikonda, and Kokapet. All vehicles are equipped with GPS tracking systems and safety warden supervisors.',
    },
    {
      q: 'How is the integrated coaching structured alongside the board syllabus?',
      a: 'To avoid student burnout, our integrated coaching is fully embedded within the daily college hours. The mornings are dedicated to Intermediate Board (IPE) lectures and practicals, while the afternoons focus on concept clearing and mock training for JEE, NEET, CLAT, or CA Foundation. This eliminates the need for separate evening academies.',
    },
    {
      q: 'What is the fee structure for various groups?',
      a: 'Our fee structure is transparent and depends on the specific group (MPC, BiPC, MEC, CEC) and the chosen coaching stream (JEE, NEET, CA, CLAT). We provide flexible payment installment options. Please submit an Enquiry Form or visit the Gandipet administrative desk to receive a detailed fee card.',
    },
    {
      q: 'Are scholarships available for students?',
      a: 'Yes, we offer Pinegrove Merit Scholarships. Concessions of up to 50% on tuition fees are awarded based on Class 10 board exam marks or high performance in our diagnostic entrance screening tests.',
    },
    {
      q: 'What documents are required during the final admission process?',
      a: 'For final enrollment, you will need to submit: Original Transfer Certificate (TC) from the previous school, Class 10 Marks Memo/Sheet, Study & Conduct Certificates, Migration Certificate (for non-state boards), copies of Aadhaar Card (student and parents), and 6 recent passport-sized photographs.',
    },
  ];

  const toggleFAQ = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-forest-soft/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Got Questions?</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Frequently Asked Questions
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              Find quick answers regarding admissions, campus life, transport routes, and our integrated coaching methodologies.
            </p>
          </div>
        </ScrollReveal>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <ScrollReveal key={idx} direction="up" delay={idx * 0.05}>
                <div 
                  className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${
                    isOpen 
                      ? 'border-gold shadow-premium shadow-gold/5 bg-gold-soft/5' 
                      : 'border-forest-soft/30 shadow-sm hover:border-forest/30 hover:shadow-md'
                  }`}
                >
                  <button
                    onClick={() => toggleFAQ(idx)}
                    className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none select-none"
                  >
                    <span className="flex items-center gap-3 font-sans text-sm md:text-base font-bold text-forest-dark pr-4">
                      <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-gold' : 'text-forest/50'}`} />
                      {faq.q}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="text-forest/60 shrink-0"
                    >
                      <ChevronDown className="w-5 h-5" />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 pb-6 pl-14 text-xs md:text-sm text-forest-dark/70 leading-relaxed font-light border-t border-forest-soft/20 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
export default FAQ;
