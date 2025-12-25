import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Youtube, Star } from 'lucide-react';
import { contactInfo } from '../mock';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-black text-white">
      <div className="container-photography section-spacing">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Brand Section */}
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              Yatinder Shikha
            </h3>
            <p className="text-sm" style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.1em' }}>
              PHOTOGRAPHY
            </p>
            <p className="text-sm text-gray-400 body-text">
              {contactInfo.hindiName}
            </p>
            <div className="flex items-center space-x-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#d4af37" color="#d4af37" />
                ))}
              </div>
              <span className="text-sm text-gray-400">{contactInfo.rating} ({contactInfo.reviewCount} reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
              Quick Links
            </h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('home')} className="text-gray-400 hover:text-white transition-colors text-sm">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="text-gray-400 hover:text-white transition-colors text-sm">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('portfolio')} className="text-gray-400 hover:text-white transition-colors text-sm">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('services')} className="text-gray-400 hover:text-white transition-colors text-sm">
                  Services
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="text-gray-400 hover:text-white transition-colors text-sm">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
              Services
            </h4>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Wedding Photography</li>
              <li className="text-gray-400 text-sm">Pre-Wedding Shoots</li>
              <li className="text-gray-400 text-sm">Portrait Photography</li>
              <li className="text-gray-400 text-sm">Fashion & Editorial</li>
              <li className="text-gray-400 text-sm">Event Photography</li>
              <li className="text-gray-400 text-sm">Cinematic Videos</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4 text-lg" style={{ fontFamily: 'var(--font-heading)' }}>
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone size={18} className="mt-1 flex-shrink-0" color="#d4af37" />
                <a href={`tel:${contactInfo.phone}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                  {contactInfo.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail size={18} className="mt-1 flex-shrink-0" color="#d4af37" />
                <a href={`mailto:${contactInfo.email}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                  {contactInfo.email}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="mt-1 flex-shrink-0" color="#d4af37" />
                <span className="text-gray-400 text-sm">
                  {contactInfo.address}
                </span>
              </li>
            </ul>
            
            {/* Social Media */}
            <div className="mt-6">
              <h5 className="font-semibold mb-3 text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                Follow Us
              </h5>
              <div className="flex space-x-4">
                <a href="#" className="hover:text-gold transition-colors" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="hover:text-gold transition-colors" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
                <a href="#" className="hover:text-gold transition-colors" aria-label="YouTube">
                  <Youtube size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © {new Date().getFullYear()} Yatinder Shikha Photography. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            Crafted with passion for capturing timeless memories
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;