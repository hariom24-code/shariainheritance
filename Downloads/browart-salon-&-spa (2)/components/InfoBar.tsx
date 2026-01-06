
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const InfoBar: React.FC = () => {
  return (
    <div className="bg-white border-y border-pink-100 py-12 md:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          <div className="flex items-start space-x-4">
            <div className="mt-1 bg-pink-50 p-2 rounded-lg text-pink-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            </div>
            <div>
              <h4 className="font-bold text-zinc-900 text-base md:text-lg">Phone & Booking</h4>
              <p className="text-sm text-zinc-600 mt-1 font-medium">Salon: {BUSINESS_INFO.salonPhone}</p>
              <div className="mt-2 space-y-1">
                {BUSINESS_INFO.contacts.map(c => (
                  <p key={c.name} className="text-xs text-zinc-500 leading-tight">{c.name}: <span className="text-zinc-700">{c.phone}</span></p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="mt-1 bg-pink-50 p-2 rounded-lg text-pink-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            </div>
            <div>
              <h4 className="font-bold text-zinc-900 text-base md:text-lg">Our Location</h4>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">{BUSINESS_INFO.address}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="mt-1 bg-pink-50 p-2 rounded-lg text-pink-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            </div>
            <div>
              <h4 className="font-bold text-zinc-900 text-base md:text-lg">Working Hours</h4>
              <div className="text-sm text-zinc-600 mt-1 space-y-1 font-medium">
                <p>Mon–Sat: {BUSINESS_INFO.hours.monSat}</p>
                <p>Sun: {BUSINESS_INFO.hours.sun}</p>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="mt-1 bg-pink-50 p-2 rounded-lg text-pink-600 shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
            </div>
            <div>
              <h4 className="font-bold text-zinc-900 text-base md:text-lg">Safe & Hygienic</h4>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                We follow strict hospital-grade hygiene protocols for your safety and comfort.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InfoBar;
