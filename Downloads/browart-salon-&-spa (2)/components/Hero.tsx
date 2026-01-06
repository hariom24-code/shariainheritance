
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-[90dvh] flex items-center pt-24 pb-12 overflow-hidden">
      {/* Animated Background Layers */}
      <div className="absolute inset-0 bg-animated-gradient -z-10">
        {/* Floating Decorative Blobs */}
        <div className="absolute top-0 right-0 w-full md:w-2/3 h-full bg-pink-100 opacity-40 rounded-l-none md:rounded-l-[200px] transform translate-x-20 animate-float"></div>
        <div className="absolute -bottom-20 -left-20 w-64 h-64 md:w-96 md:h-96 bg-pink-200/20 rounded-full blur-3xl animate-pulse-soft"></div>
        
        {/* Pattern overlay */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
      </div>

      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        <div className="w-full md:w-1/2 text-center md:text-left animate-fade-in order-2 md:order-1">
          <h2 className="text-pink-600 font-semibold tracking-widest uppercase text-xs md:text-sm mb-4">Royal Care, Always</h2>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-zinc-900 leading-tight mb-6">
            Premium Brow, <br /> Beauty & Spa
          </h1>
          <p className="text-zinc-600 text-base md:text-lg lg:text-xl mb-8 md:mb-10 max-w-lg mx-auto md:mx-0">
            Professional threading, waxing, tinting, lashes, facials & bridal services in Hanover Park. Experience beauty at its finest.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start">
            <a 
              href="#contact" 
              onClick={handleScrollToContact}
              className="group bg-zinc-900 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-pink-200 hover:bg-zinc-800 hover:scale-105 active:scale-95 text-center flex items-center justify-center space-x-2"
            >
              <span>Book Appointment</span>
              <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
            <a 
              href={`tel:${BUSINESS_INFO.salonPhone}`} 
              className="bg-white border border-pink-200 text-zinc-900 px-8 py-4 rounded-full font-semibold hover:bg-pink-50 hover:border-pink-300 hover:scale-105 active:scale-95 transition-all shadow-sm hover:shadow-md text-center"
            >
              Call Now
            </a>
          </div>
        </div>

        <div className="w-full md:w-1/2 flex justify-center animate-fade-in order-1 md:order-2" style={{ animationDelay: '0.2s' }}>
          <div className="relative w-full max-w-[280px] sm:max-w-[350px] md:max-w-[450px] aspect-[3/4]">
            {/* Image Container with subtle hover lift */}
            <div className="w-full h-full overflow-hidden rounded-[40px] md:rounded-[50px] shadow-2xl transition-transform duration-700 hover:-translate-y-2">
              <img 
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=1200" 
                alt="Salon Model" 
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-110"
              />
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white p-4 sm:p-6 rounded-2xl shadow-xl hidden sm:block animate-float" style={{ animationDelay: '1s' }}>
              <div className="flex items-center space-x-3">
                <div className="bg-pink-100 p-2 sm:p-3 rounded-full">
                  <svg className="w-4 h-4 sm:w-6 sm:h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <p className="text-zinc-900 font-bold text-xs sm:text-sm md:text-base">100% Professional</p>
                  <p className="text-zinc-500 text-[10px] sm:text-xs italic">Quality Care Guaranteed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
