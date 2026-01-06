
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col space-y-4 z-50">
      {/* WhatsApp Link */}
      <a 
        href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
        aria-label="Contact on WhatsApp"
      >
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.038 3.284l-.569 2.103 2.152-.565c.955.51 1.927.817 3.141.817 3.181 0 5.767-2.587 5.768-5.766 0-3.181-2.587-5.767-5.768-5.767m4.711 8.112c-.2.533-1.162 1.012-1.604 1.083-.442.071-.97.101-2.994-.734-2.133-.878-3.488-3.041-3.595-3.183-.106-.142-.868-1.151-.868-2.193 0-1.042.544-1.554.738-1.766.194-.212.426-.265.567-.265.141 0 .283.001.408.006.133.006.312-.05.488.374.177.424.603 1.467.656 1.573.053.106.088.23.018.371-.07.141-.106.23-.212.353-.106.124-.224.277-.32.371-.106.106-.217.222-.093.435.124.212.55.908 1.182 1.472.812.723 1.495.946 1.708 1.052.212.106.336.088.46-.053.124-.141.53-.618.672-.829.141-.212.283-.177.477-.106.195.071 1.238.583 1.45.689.212.106.354.159.407.247.053.089.053.514-.147 1.047z"/>
        </svg>
      </a>

      {/* Call Button */}
      <a 
        href={`tel:${BUSINESS_INFO.salonPhone}`}
        className="bg-zinc-900 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex md:hidden items-center justify-center"
        aria-label="Call Now"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>
      </a>
    </div>
  );
};

export default WhatsAppButton;
