import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { contactInfo } from '../mock';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    if (location.pathname !== '/') {
      window.location.href = `/#${sectionId}`;
      return;
    }
    
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="container-photography">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex flex-col">
            <span className="text-2xl font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>
              Yatinder Shikha
            </span>
            <span className="text-xs" style={{ fontFamily: 'var(--font-body)', letterSpacing: '0.1em' }}>
              PHOTOGRAPHY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="nav-link hover:text-gray-600 transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="nav-link hover:text-gray-600 transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="nav-link hover:text-gray-600 transition-colors">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('services')} className="nav-link hover:text-gray-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="nav-link hover:text-gray-600 transition-colors">
              Reviews
            </button>
            <button onClick={() => scrollToSection('contact')} className="nav-link hover:text-gray-600 transition-colors">
              Contact
            </button>
            <a href={`tel:${contactInfo.phone}`} className="btn-primary flex items-center space-x-2">
              <Phone size={16} />
              <span>Book Now</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-4">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left nav-link py-2">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left nav-link py-2">
              About
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="block w-full text-left nav-link py-2">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left nav-link py-2">
              Services
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="block w-full text-left nav-link py-2">
              Reviews
            </button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left nav-link py-2">
              Contact
            </button>
            <a href={`tel:${contactInfo.phone}`} className="btn-primary flex items-center justify-center space-x-2 w-full">
              <Phone size={16} />
              <span>Book Now</span>
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;