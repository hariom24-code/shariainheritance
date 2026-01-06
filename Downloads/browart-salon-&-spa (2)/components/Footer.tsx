
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Footer: React.FC = () => {
  const handleInternalLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-zinc-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1 text-center md:text-left">
            <a 
              href="#home" 
              onClick={(e) => handleInternalLinkClick(e, 'home')}
              className="flex flex-col mb-8 items-center md:items-start"
            >
              <span className="text-3xl font-serif font-bold tracking-tight text-white">
                BrowArt
              </span>
              <span className="text-sm uppercase tracking-[0.2em] font-medium text-pink-500">Salon & Spa</span>
            </a>
            <p className="text-zinc-400 leading-relaxed mb-8 max-w-xs mx-auto md:mx-0">
              Premium brow, beauty & spa services in Hanover Park. Royal treatment for every client who walks through our doors.
            </p>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Quick Links</h4>
            <ul className="space-y-4 text-zinc-400">
              <li>
                <a 
                  href="#home" 
                  onClick={(e) => handleInternalLinkClick(e, 'home')}
                  className="hover:text-pink-500 transition-colors cursor-pointer"
                >
                  Home
                </a>
              </li>
              <li>
                <a 
                  href="#services" 
                  onClick={(e) => handleInternalLinkClick(e, 'services')}
                  className="hover:text-pink-500 transition-colors cursor-pointer"
                >
                  Services
                </a>
              </li>
              <li>
                <a 
                  href="#about" 
                  onClick={(e) => handleInternalLinkClick(e, 'about')}
                  className="hover:text-pink-500 transition-colors cursor-pointer"
                >
                  About Us
                </a>
              </li>
              <li>
                <a 
                  href="#gallery" 
                  onClick={(e) => handleInternalLinkClick(e, 'gallery')}
                  className="hover:text-pink-500 transition-colors cursor-pointer"
                >
                  Gallery
                </a>
              </li>
              <li>
                <a 
                  href="#contact" 
                  onClick={(e) => handleInternalLinkClick(e, 'contact')}
                  className="hover:text-pink-500 transition-colors cursor-pointer"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Business Info</h4>
            <ul className="space-y-4 text-zinc-400 text-sm">
              <li className="flex items-start space-x-3 justify-center md:justify-start">
                <svg className="w-5 h-5 text-pink-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span className="max-w-[200px]">{BUSINESS_INFO.address}</span>
              </li>
              <li className="flex items-center space-x-3 justify-center md:justify-start">
                <svg className="w-5 h-5 text-pink-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                <a href={`tel:${BUSINESS_INFO.salonPhone}`} className="hover:text-pink-500 transition-colors">{BUSINESS_INFO.salonPhone}</a>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-white font-bold mb-8 uppercase tracking-widest text-sm">Working Hours</h4>
            <ul className="space-y-4 text-zinc-400 text-sm max-w-[240px] mx-auto md:mx-0">
              <li className="flex justify-between">
                <span>Mon – Sat</span>
                <span>{BUSINESS_INFO.hours.monSat}</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span>{BUSINESS_INFO.hours.sun}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center text-zinc-500 text-sm">
          <p className="mb-4 md:mb-0 text-center md:text-left">© {new Date().getFullYear()} {BUSINESS_INFO.name}. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
