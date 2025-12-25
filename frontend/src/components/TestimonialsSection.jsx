import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { testimonials } from '../mock';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="section-spacing-large bg-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="container-photography relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="caption-text uppercase mb-2" style={{ color: 'var(--color-gold)' }}>
            Client Reviews
          </p>
          <h2 className="section-title mb-4">What Our Clients Say</h2>
          <div className="flex items-center justify-center space-x-2 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill="#d4af37" color="#d4af37" />
              ))}
            </div>
            <span className="body-text">4.9 out of 5 (74 reviews)</span>
          </div>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white bg-opacity-5 backdrop-blur-sm rounded-lg p-8 md:p-12 relative">
            <Quote size={48} className="absolute top-4 left-4 opacity-20" style={{ color: 'var(--color-gold)' }} />
            
            <div className="text-center space-y-6">
              <p className="body-text text-lg md:text-xl italic text-gray-200">
                "{currentTestimonial.text}"
              </p>
              
              <div>
                <div className="flex justify-center mb-2">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} fill="#d4af37" color="#d4af37" />
                  ))}
                </div>
                <h4 className="subsection-title text-white">{currentTestimonial.name}</h4>
                <p className="caption-text" style={{ color: 'var(--color-gold)' }}>
                  {currentTestimonial.service}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white bg-opacity-10 hover:bg-opacity-20 p-3 rounded-full transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white bg-opacity-10 hover:bg-opacity-20 p-3 rounded-full transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'bg-white w-6'
                  : 'bg-white bg-opacity-30 hover:bg-opacity-50'
              }`}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;