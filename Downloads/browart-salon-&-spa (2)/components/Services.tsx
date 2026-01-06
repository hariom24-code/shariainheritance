
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <section id="services" className="py-20 md:py-24 bg-pink-50/30">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-zinc-900 mb-4 md:mb-6">Our Services</h2>
          <div className="h-1 w-16 md:w-20 bg-pink-500 mx-auto mb-6"></div>
          <p className="text-zinc-600 text-base md:text-lg">
            From meticulous threading to rejuvenating facials, we offer a full range of beauty and spa treatments tailored to your unique needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((category) => (
            <div 
              key={category.id} 
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-pink-100 flex flex-col"
            >
              <div className="h-44 md:h-48 overflow-hidden relative group shrink-0">
                <img 
                  src={category.image} 
                  alt={category.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <h3 className="text-white text-lg md:text-xl font-bold">{category.title}</h3>
                </div>
              </div>
              <div className="p-6 flex-grow">
                <ul className="space-y-3">
                  {category.items.map((item, idx) => (
                    <li key={idx} className="flex justify-between items-center group">
                      <span className="text-zinc-700 group-hover:text-pink-600 transition-colors text-xs md:text-sm font-medium leading-tight">• {item.name}</span>
                      {item.price && <span className="text-pink-600 font-bold text-xs md:text-sm ml-2">{item.price}</span>}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-4 bg-pink-50/50 border-t border-pink-100 mt-auto">
                <a 
                  href="#contact" 
                  onClick={handleBookClick}
                  className="block text-center text-zinc-900 font-bold text-xs md:text-sm uppercase tracking-wider hover:text-pink-600 transition-colors active:scale-95 transform duration-75"
                >
                  Book Service →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
