import React, { useState } from 'react';
import { ClipboardList, Users2, Landmark, CheckCircle, Send } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import RippleButton from './RippleButton';

interface FormData {
  studentName: string;
  parentName: string;
  phone: string;
  email: string;
  stream: string;
  batch: string;
  message: string;
}

interface FormErrors {
  studentName?: string;
  parentName?: string;
  phone?: string;
  email?: string;
  stream?: string;
  batch?: string;
}

export const Admissions: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Submit Enquiry',
      desc: 'Fill out our digital enquiry form below or visit the campus to express interest and collect the brochure.',
      icon: <ClipboardList className="w-5 h-5 text-forest" />,
    },
    {
      step: '02',
      title: 'Academic Counselling',
      desc: 'Meet our senior counselors to discuss student strengths, career aspirations, and align on optimal streams (MPC/BiPC/MEC/CEC).',
      icon: <Users2 className="w-5 h-5 text-gold" />,
    },
    {
      step: '03',
      title: 'Campus Tour',
      desc: 'Tour our state-of-the-art labs, library, sport courts, and hostel residency at Gandipet, Hyderabad.',
      icon: <Landmark className="w-5 h-5 text-forest" />,
    },
    {
      step: '04',
      title: 'Final Admission',
      desc: 'Complete documentation verification, fee details clearance, and secure allotment of the student seat.',
      icon: <CheckCircle className="w-5 h-5 text-gold" />,
    },
  ];

  const [formData, setFormData] = useState<FormData>({
    studentName: '',
    parentName: '',
    phone: '',
    email: '',
    stream: '',
    batch: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = 'Student name is required';
    }
    if (!formData.parentName.trim()) {
      newErrors.parentName = 'Parent/Guardian name is required';
    }
    
    // Phone validation (10 digits)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.stream) {
      newErrors.stream = 'Please select a study stream';
    }
    if (!formData.batch) {
      newErrors.batch = 'Please select a preferred batch';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error for field when changed
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Mock API Call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setFormData({
        studentName: '',
        parentName: '',
        phone: '',
        email: '',
        stream: '',
        batch: '',
        message: '',
      });
    }, 1500);
  };

  return (
    <section id="admissions" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-gold-soft/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-forest-soft/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Admissions</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Your Pathway to Success
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              We maintain a transparent, merit-based admission procedure. Follow our steps or submit an enquiry to secure a session with an academic expert.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Timeline - Left Column */}
          <div className="lg:col-span-6 space-y-8">
            <ScrollReveal direction="left">
              <h3 className="font-serif text-2xl font-bold text-forest-dark mb-6">
                Admission Process Timeline
              </h3>
            </ScrollReveal>

            <div className="relative border-l border-forest-soft/80 pl-6 ml-4 space-y-8">
              {steps.map((step, idx) => (
                <ScrollReveal key={idx} direction="left" delay={idx * 0.1}>
                  <div className="relative group">
                    {/* Circle icon marker */}
                    <div className="absolute -left-[45px] top-0 w-10 h-10 rounded-full bg-white border border-forest-soft flex items-center justify-center shadow-md group-hover:border-gold group-hover:scale-105 transition-all duration-300">
                      {step.icon}
                    </div>
                    
                    <div className="bg-forest-soft/20 border border-forest-soft/30 rounded-2xl p-6 group-hover:border-gold/30 transition-all duration-300">
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="font-sans text-base font-bold text-forest-dark">
                          {step.title}
                        </h4>
                        <span className="text-xs font-bold text-gold/80">{step.step}</span>
                      </div>
                      <p className="text-forest-dark/70 text-xs md:text-sm leading-relaxed font-light">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Enquiry Form - Right Column */}
          <div className="lg:col-span-6">
            <ScrollReveal direction="right">
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-premium border border-forest-soft/20 relative overflow-hidden">
                {/* Visual border details */}
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-forest via-gold to-forest" />
                
                <h3 className="font-serif text-2xl font-bold text-forest-dark mb-2">
                  Academic Enquiry Form
                </h3>
                <p className="text-forest-dark/50 text-xs md:text-sm mb-8">
                  Submit details below. Our admissions coordinator will reach out to you within 24 business hours.
                </p>

                {submitSuccess ? (
                  <div className="py-12 text-center flex flex-col items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-forest-soft text-forest flex items-center justify-center mb-6 border border-forest/20 shadow-md">
                      <CheckCircle className="w-8 h-8 text-forest" />
                    </div>
                    <h4 className="font-serif text-2xl font-bold text-forest-dark mb-2">
                      Enquiry Submitted!
                    </h4>
                    <p className="text-forest-dark/60 text-sm max-w-sm leading-relaxed mb-6">
                      Thank you for your interest in Pinegrove Junior College. We have sent a confirmation email and will call you shortly.
                    </p>
                    <RippleButton 
                      variant="secondary" 
                      onClick={() => setSubmitSuccess(false)}
                      className="text-xs"
                    >
                      Submit Another Enquiry
                    </RippleButton>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Student Name */}
                    <div>
                      <label htmlFor="studentName" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                        Student Full Name *
                      </label>
                      <input
                        type="text"
                        id="studentName"
                        name="studentName"
                        value={formData.studentName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.studentName ? 'border-red-500' : 'border-forest-soft'
                        } focus:outline-none focus:border-forest text-sm bg-forest-soft/10`}
                        placeholder="e.g. Rahul Sharma"
                      />
                      {errors.studentName && (
                        <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.studentName}</p>
                      )}
                    </div>

                    {/* Parent Name */}
                    <div>
                      <label htmlFor="parentName" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                        Parent / Guardian Name *
                      </label>
                      <input
                        type="text"
                        id="parentName"
                        name="parentName"
                        value={formData.parentName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.parentName ? 'border-red-500' : 'border-forest-soft'
                        } focus:outline-none focus:border-forest text-sm bg-forest-soft/10`}
                        placeholder="e.g. Ramesh Sharma"
                      />
                      {errors.parentName && (
                        <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.parentName}</p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Phone */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.phone ? 'border-red-500' : 'border-forest-soft'
                          } focus:outline-none focus:border-forest text-sm bg-forest-soft/10`}
                          placeholder="10-digit number"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.phone}</p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.email ? 'border-red-500' : 'border-forest-soft'
                          } focus:outline-none focus:border-forest text-sm bg-forest-soft/10`}
                          placeholder="name@example.com"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Stream */}
                      <div>
                        <label htmlFor="stream" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                          Selected Stream *
                        </label>
                        <select
                          id="stream"
                          name="stream"
                          value={formData.stream}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.stream ? 'border-red-500' : 'border-forest-soft'
                          } focus:outline-none focus:border-forest text-sm bg-forest-soft/10`}
                        >
                          <option value="">Select Stream</option>
                          <option value="MPC">MPC (Mathematics, Physics, Chemistry)</option>
                          <option value="BiPC">BiPC (Biology, Physics, Chemistry)</option>
                          <option value="MEC">MEC (Maths, Economics, Commerce)</option>
                          <option value="CEC">CEC (Civics, Economics, Commerce)</option>
                        </select>
                        {errors.stream && (
                          <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.stream}</p>
                        )}
                      </div>

                      {/* Batch */}
                      <div>
                        <label htmlFor="batch" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                          Preferred Batch *
                        </label>
                        <select
                          id="batch"
                          name="batch"
                          value={formData.batch}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border ${
                            errors.batch ? 'border-red-500' : 'border-forest-soft'
                          } focus:outline-none focus:border-forest text-sm bg-forest-soft/10`}
                        >
                          <option value="">Select Batch</option>
                          <option value="Foundation">Foundation (2 Years)</option>
                          <option value="Long Term">Long Term (1 Year)</option>
                          <option value="Crash Course">Crash Course (Fast-Track)</option>
                        </select>
                        {errors.batch && (
                          <p className="text-red-500 text-[11px] mt-1 font-semibold">{errors.batch}</p>
                        )}
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-bold uppercase text-forest-dark/80 mb-1.5">
                        Additional message / questions
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={3}
                        className="w-full px-4 py-3 rounded-xl border border-forest-soft focus:outline-none focus:border-forest text-sm bg-forest-soft/10 resize-none"
                        placeholder="Type any questions you have here..."
                      />
                    </div>

                    <RippleButton
                      variant="primary"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full !py-4 mt-2 justify-center shadow-md font-semibold text-sm"
                    >
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-gold shrink-0" />
                          <span>Submit Academic Enquiry</span>
                        </>
                      )}
                    </RippleButton>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Admissions;
