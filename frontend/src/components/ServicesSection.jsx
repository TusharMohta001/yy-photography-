import React from 'react';
import { Check } from 'lucide-react';
import { services } from '../mock';

const ServicesSection = () => {
  return (
    <section id="services" className="section-spacing-large bg-gray-50">
      <div className="container-photography">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="caption-text uppercase mb-2" style={{ color: 'var(--color-gold)' }}>
            What We Offer
          </p>
          <h2 className="section-title mb-4">Our Services</h2>
          <p className="body-text text-gray-600 max-w-2xl mx-auto">
            Professional photography services tailored to capture your most precious moments with artistic excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="mb-6">
                <h3 className="subsection-title mb-3 group-hover:text-gray-600 transition-colors">
                  {service.title}
                </h3>
                <p className="body-text text-gray-600">
                  {service.description}
                </p>
              </div>
              
              <ul className="space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <Check size={20} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--color-gold)' }} />
                    <span className="caption-text text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-secondary w-full mt-6"
              >
                Inquire Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;