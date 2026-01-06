
import React, { useState, useEffect } from 'react';
import { BUSINESS_INFO } from '../constants';

interface HeaderProps {
  isScrolled: boolean;
}

const Header: React.FC<HeaderProps> = ({ isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'About', id: 'about' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100; // Offset for header height

      const sections = navLinks.map(link => {
        const element = document.getElementById(link.id);
        if (element) {
          return {
            id: link.id,
            offsetTop: element.offsetTop,
            offsetBottom: element.offsetTop + element.offsetHeight
          };
        }
        return null;
      }).filter(Boolean);

      const currentSection = sections.find(section => 
        scrollPosition >= section!.offsetTop && scrollPosition < section!.offsetBottom
      );

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => setIsOpen(false);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // Offset for header height
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || isOpen ? 'bg-white shadow-md py-3 md:py-2' : 'bg-transparent py-5 md:py-4'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#home" 
          onClick={(e) => handleClick(e, 'home')}
          className="flex flex-col group"
        >
          <span className="text-xl md:text-2xl font-serif font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-pink-600">
            BrowArt
          </span>
          <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] font-bold text-pink-600">Salon & Spa</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-6 lg:space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleClick(e, link.id)}
              className={`font-bold transition-all text-xs uppercase tracking-widest relative pb-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-pink-500 after:transition-all ${
                activeSection === link.id 
                ? 'text-pink-600 after:w-full' 
                : 'text-zinc-800 hover:text-pink-600 after:w-0 hover:after:w-full'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-zinc-900 p-2 focus:outline-none hover:bg-pink-50 rounded-lg transition-colors"
          aria-label="Toggle Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Nav */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white border-b border-pink-100 shadow-xl transition-all duration-300 ease-in-out origin-top ${
          isOpen ? 'scale-y-100 opacity-100 pointer-events-auto' : 'scale-y-0 opacity-0 pointer-events-none'
        }`}
      >
        <nav className="px-6 py-8 flex flex-col space-y-6">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleClick(e, link.id)}
              className={`font-bold uppercase text-sm tracking-widest border-l-4 pl-4 py-2 transition-all ${
                activeSection === link.id 
                ? 'text-pink-600 border-pink-500 bg-pink-50' 
                : 'text-zinc-800 border-transparent hover:border-pink-500 hover:bg-zinc-50'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href={`tel:${BUSINESS_INFO.salonPhone}`}
            className="bg-zinc-900 text-white text-center py-4 rounded-xl font-bold uppercase tracking-widest text-xs shadow-lg active:scale-95 transition-transform"
          >
            Call Now: {BUSINESS_INFO.salonPhone}
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
