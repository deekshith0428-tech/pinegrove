import React from 'react';
import { 
  MapPin, Phone, Mail, Clock, MessageSquare
} from 'lucide-react';
import ScrollReveal from './ScrollReveal';

export const Contact: React.FC = () => {
  const contactDetails = [
    {
      icon: <MapPin className="w-5 h-5 text-forest" />,
      title: 'Campus Address',
      content: 'Gandipet Road, near Ocean Park, Gandipet, Hyderabad, Telangana 500075',
      action: (
        <a 
          href="https://maps.google.com/?q=Gandipet+Hyderabad" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-xs font-bold text-gold hover:text-gold-dark mt-2 inline-block"
        >
          Get Directions &rarr;
        </a>
      )
    },
    {
      icon: <Phone className="w-5 h-5 text-gold" />,
      title: 'Phone Numbers',
      content: 'Admissions: +91 98765 43210\nOffice Desk: +91 98765 43211',
      action: (
        <a 
          href="tel:+919876543210" 
          className="text-xs font-bold text-forest hover:text-forest-dark mt-2 inline-block"
        >
          Call Admissions Desk &rarr;
        </a>
      )
    },
    {
      icon: <Mail className="w-5 h-5 text-forest" />,
      title: 'Email Addresses',
      content: 'admissions@pinegrove.edu.in\ninfo@pinegrove.edu.in',
      action: (
        <a 
          href="mailto:admissions@pinegrove.edu.in" 
          className="text-xs font-bold text-gold hover:text-gold-dark mt-2 inline-block"
        >
          Send Email &rarr;
        </a>
      )
    },
    {
      icon: <Clock className="w-5 h-5 text-gold" />,
      title: 'Office Working Hours',
      content: 'Monday - Saturday: 8:00 AM - 4:30 PM\nSunday: Closed',
    },
  ];

  return (
    <section id="contact" className="py-24 bg-forest-soft/30 relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-forest/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-forest font-semibold">Contact Us</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Get In Touch With Us
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              Have questions about stream selection, fee structure, hostel boarding, or transport? Reach out to our team or visit our Gandipet campus.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Details - Left Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              {contactDetails.map((detail, idx) => (
                <ScrollReveal key={idx} direction="right" delay={idx * 0.05}>
                  <div className="bg-white p-6 rounded-2xl border border-forest-soft/20 shadow-premium flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-forest-soft flex items-center justify-center shrink-0">
                      {detail.icon}
                    </div>
                    <div>
                      <h4 className="font-sans text-sm font-bold text-forest-dark mb-1">
                        {detail.title}
                      </h4>
                      <p className="text-forest-dark/65 text-xs md:text-sm leading-relaxed whitespace-pre-line font-light">
                        {detail.content}
                      </p>
                      {detail.action}
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            {/* Quick Actions */}
            <ScrollReveal direction="up">
              <div className="bg-forest-dark text-white p-6 rounded-2xl shadow-lg border border-forest-soft/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                  <h4 className="font-sans text-sm font-bold text-gold mb-1">
                    Connect on WhatsApp
                  </h4>
                  <p className="text-white/60 text-xs font-light">
                    Direct instant chat assistance with our admissions team.
                  </p>
                </div>
                
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-300 active:scale-95 shadow-md w-fit select-none"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat Now
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Google Map - Right Column */}
          <div className="lg:col-span-7 h-[450px]">
            <ScrollReveal direction="left" className="h-full">
              <div className="w-full h-full rounded-3xl overflow-hidden border border-forest-soft/30 shadow-premium relative bg-white">
                {/* Google Map iframe pointing to Gandipet, Hyderabad */}
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.044974751413!2d78.32924107599042!3d17.385558902506894!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb95ab17c040d1%3A0xe5a36371c1b18cc!2sGandipet%2C%20Hyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pinegrove Junior College Location Map"
                  className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
export default Contact;
