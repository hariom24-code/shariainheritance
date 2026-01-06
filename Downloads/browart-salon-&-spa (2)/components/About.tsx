
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2 order-2 lg:order-1">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <img 
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800" 
                alt="Salon Interior" 
                className="rounded-3xl shadow-2xl z-10 relative w-full h-auto"
              />
              <div className="absolute -top-6 -right-6 sm:-top-10 sm:-right-10 w-24 h-24 sm:w-40 sm:h-40 bg-pink-100 rounded-full -z-0"></div>
              <div className="absolute -bottom-6 -left-6 sm:-bottom-10 sm:-left-10 w-40 h-40 sm:w-60 sm:h-60 bg-pink-50 rounded-[40px] sm:rounded-[60px] -z-0"></div>
            </div>
          </div>
          <div className="w-full lg:w-1/2 order-1 lg:order-2 text-center lg:text-left">
            <h2 className="text-pink-600 font-semibold tracking-widest uppercase text-xs md:text-sm mb-4">Our Story</h2>
            <h3 className="text-3xl md:text-4xl lg:text-5xl font-serif text-zinc-900 mb-6 md:mb-8 leading-tight">
              Dedicated to Your <br /> Confidence & Beauty
            </h3>
            <div className="space-y-4 md:space-y-6">
              <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                BrowArt Salon & Spa is dedicated to delivering high-quality beauty and spa services with care, hygiene, and professionalism. Our experienced team ensures every client feels confident, relaxed, and beautiful.
              </p>
              <p className="text-zinc-600 text-base md:text-lg leading-relaxed">
                With years of expertise in Hanover Park, we have built a reputation for excellence in threading, waxing, and specialized bridal services. We use premium products and the latest techniques to ensure you receive royal treatment every time.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-8 mt-10 md:mt-12 max-w-sm mx-auto lg:mx-0">
              <div className="p-4 bg-pink-50 rounded-2xl">
                <p className="text-2xl md:text-3xl font-serif text-pink-600 font-bold mb-1">10+</p>
                <p className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest font-semibold">Years Experience</p>
              </div>
              <div className="p-4 bg-pink-50 rounded-2xl">
                <p className="text-2xl md:text-3xl font-serif text-pink-600 font-bold mb-1">5k+</p>
                <p className="text-[10px] md:text-xs text-zinc-500 uppercase tracking-widest font-semibold">Happy Clients</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
