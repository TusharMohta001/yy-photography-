import React from 'react';
import { Camera, Award, Users, Image } from 'lucide-react';
import { aboutInfo } from '../mock';

const AboutSection = () => {
  const stats = [
    {
      icon: Camera,
      value: `${aboutInfo.yearsOfExperience}+`,
      label: 'Years Experience'
    },
    {
      icon: Image,
      value: aboutInfo.photosShots,
      label: 'Photos Captured'
    },
    {
      icon: Users,
      value: aboutInfo.happyClients,
      label: 'Happy Clients'
    },
    {
      icon: Award,
      value: aboutInfo.awards,
      label: 'Awards Won'
    }
  ];

  return (
    <section id="about" className="section-spacing-large bg-gray-50">
      <div className="container-photography">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="img-zoom rounded-lg overflow-hidden h-64">
                <img
                  src="https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=500"
                  alt="Photography equipment"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="img-zoom rounded-lg overflow-hidden h-80">
                <img
                  src="https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=500"
                  alt="Photographer at work"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="img-zoom rounded-lg overflow-hidden h-80">
                <img
                  src="https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=500"
                  alt="Professional camera"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="img-zoom rounded-lg overflow-hidden h-64">
                <img
                  src="https://images.unsplash.com/photo-1598287136734-8f1d4d6c2f6b?w=500"
                  alt="Behind the scenes"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="caption-text uppercase mb-2" style={{ color: 'var(--color-gold)' }}>
                About Us
              </p>
              <h2 className="section-title mb-4">{aboutInfo.title}</h2>
            </div>
            
            <p className="body-text text-gray-700">
              {aboutInfo.description}
            </p>
            
            <p className="body-text text-gray-700">
              We believe that every moment is precious and deserves to be captured with care and creativity. Our approach combines technical excellence with artistic vision, ensuring that your memories are preserved in the most beautiful way possible.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center p-4 bg-white rounded-lg shadow-sm">
                    <Icon size={32} className="mx-auto mb-2" color="var(--color-gold)" />
                    <div className="subsection-title" style={{ color: 'var(--color-primary)' }}>
                      {stat.value}
                    </div>
                    <p className="caption-text">{stat.label}</p>
                  </div>
                );
              })}
            </div>

            <button 
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn-primary mt-4"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;