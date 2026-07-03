import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

// Import images
import campusImg from '../assets/hero_campus.jpg';
import classroomImg from '../assets/classroom.jpg';
import labImg from '../assets/science_lab.jpg';
import sportsImg from '../assets/sports.jpg';
import libraryImg from '../assets/library.jpg';
import hostelImg from '../assets/hostel.jpg';

export const Gallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const categories = ['All', 'Campus', 'Classrooms', 'Labs', 'Sports', 'Hostel', 'Library'];

  const items = [
    { src: campusImg, category: 'Campus', title: 'Main College Building' },
    { src: classroomImg, category: 'Classrooms', title: 'Interactive Smart Lecture Hall' },
    { src: labImg, category: 'Labs', title: 'Chemistry Laboratory' },
    { src: sportsImg, category: 'Sports', title: 'Outdoor Play Arena' },
    { src: libraryImg, category: 'Library', title: 'Student Study Zones & Library' },
    { src: hostelImg, category: 'Hostel', title: 'Modern Twin Hostel Accommodation' },
    { src: classroomImg, category: 'Classrooms', title: 'Conceptual MPC Study Session' },
    { src: labImg, category: 'Labs', title: 'Physics Research Lab' },
    { src: campusImg, category: 'Campus', title: 'Lush Green Entrance lawns' },
  ];

  const filteredItems = activeFilter === 'All' 
    ? items 
    : items.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-80 h-80 bg-forest-soft/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <ScrollReveal direction="up">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-gold">Visual Tour</span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest-dark mt-2 mb-4">
              Explore Our Campus & Life
            </h2>
            <div className="w-20 h-[3px] bg-gold mx-auto mb-6" />
            <p className="text-forest-dark/70 text-sm md:text-base leading-relaxed">
              Take a visual tour through our state-of-the-art labs, modern smart classrooms, green sporting fields, and comfortable hostels.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Buttons */}
        <ScrollReveal direction="up">
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-forest text-white shadow-md'
                    : 'bg-forest-soft/40 text-forest hover:bg-forest-soft/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <ScrollReveal key={idx} direction="scale" delay={idx * 0.05}>
              <div 
                onClick={() => setSelectedImage(item.src)}
                className="group relative h-72 rounded-2xl overflow-hidden cursor-pointer shadow-premium hover:shadow-premium-hover border border-forest-soft/10"
              >
                <img 
                  src={item.src} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />
                {/* Glassmorphic hover overlay */}
                <div className="absolute inset-0 bg-forest-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex justify-between items-center text-white">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-gold tracking-widest block mb-1">
                        {item.category}
                      </span>
                      <h4 className="font-serif text-lg font-bold">
                        {item.title}
                      </h4>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20">
                      <Maximize2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox / Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-premium-dark/95 backdrop-blur-md flex items-center justify-center p-4">
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 text-white hover:text-gold p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="max-w-5xl max-h-[85vh] w-full overflow-hidden rounded-2xl relative shadow-2xl">
            <img 
              src={selectedImage} 
              alt="Lightbox View" 
              className="w-full h-auto max-h-[85vh] object-contain mx-auto"
            />
          </div>
        </div>
      )}
    </section>
  );
};
export default Gallery;
