import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioCategories } from '../mock';

const PortfolioSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('wedding');
  const [lightboxImage, setLightboxImage] = useState(null);
  const [hoveredImage, setHoveredImage] = useState(null);

  const currentCategory = portfolioCategories.find(cat => cat.id === selectedCategory);

  return (
    <section id="portfolio" className="section-spacing-large">
      <div className="container-photography">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="caption-text uppercase mb-2" style={{ color: 'var(--color-gold)' }}>
            Our Work
          </p>
          <h2 className="section-title mb-4">Portfolio</h2>
          <p className="body-text text-gray-600 max-w-2xl mx-auto">
            Explore our collection of wedding, portrait, and lifestyle photography. Each image tells a unique story.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {portfolioCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-2 transition-all ${
                selectedCategory === category.id
                  ? 'bg-black text-white'
                  : 'bg-white text-black border-2 border-black hover:bg-black hover:text-white'
              }`}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.875rem',
                fontWeight: '500',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Masonry Gallery */}
        <div className="masonry-grid">
          {currentCategory?.images.map((image) => (
            <div 
              key={image.id} 
              className="masonry-item img-zoom cursor-pointer"
              onClick={() => setLightboxImage(image)}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full rounded-lg shadow-md"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxImage && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
            onClick={() => setLightboxImage(null)}
          >
            <X size={32} />
          </button>
          <img
            src={lightboxImage.url}
            alt={lightboxImage.alt}
            className="max-w-full max-h-[90vh] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;