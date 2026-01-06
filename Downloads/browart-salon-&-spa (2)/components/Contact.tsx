
import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    if (!formData.name || !formData.phone) {
      alert("Please provide at least your name and phone number.");
      return;
    }

    // Construct the WhatsApp message
    const whatsappMessage = `Hi BrowArt Salon & Spa, my name is ${formData.name}.
    
I'm interested in booking a service.
Phone: ${formData.phone}
Email: ${formData.email || 'Not provided'}
Message: ${formData.message || 'I would like to book an appointment.'}`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodedMessage}`;

    // Open WhatsApp in a new tab
    window.open(whatsappUrl, '_blank');

    // Show success state
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    
    // Reset form
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Info & Map */}
          <div className="lg:w-1/2">
            <h2 className="text-4xl font-serif text-zinc-900 mb-8">Get In Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex items-center space-x-6">
                <div className="bg-pink-100 p-4 rounded-2xl text-pink-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Our Address</p>
                  <p className="text-zinc-900 font-medium">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-center space-x-6">
                <div className="bg-pink-100 p-4 rounded-2xl text-pink-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <div>
                  <p className="text-zinc-500 uppercase tracking-widest text-xs font-bold mb-1">Call Us Anytime</p>
                  <p className="text-zinc-900 font-medium">{BUSINESS_INFO.salonPhone}</p>
                </div>
              </div>
            </div>

            {/* Google Map */}
            <div className="rounded-3xl overflow-hidden shadow-inner h-[400px] bg-zinc-100 border border-pink-100 relative">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2966.505701831737!2d-88.13214772390143!3d41.96803926012431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fa9e48118080f%3A0xe54d682490b40742!2s1230%20E%20Lake%20St%2C%20Hanover%20Park%2C%20IL%2060133!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700"
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="lg:w-1/2">
            <div className="bg-pink-50 p-10 rounded-[40px] shadow-sm">
              <h3 className="text-3xl font-serif text-zinc-900 mb-2 text-center md:text-left">Send Us a Message</h3>
              <p className="text-zinc-500 mb-8 text-sm text-center md:text-left">Your request will be sent directly to our WhatsApp for a faster response.</p>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
                      placeholder="630-366-1001"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-zinc-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full px-6 py-4 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 mb-2">Message / Requested Service</label>
                  <textarea 
                    rows={4} 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full px-6 py-4 rounded-2xl bg-white border border-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-500 transition-all"
                    placeholder="E.g., I'd like to book an eyebrow threading for Saturday."
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full bg-[#25D366] text-white py-5 rounded-2xl font-bold hover:bg-[#128C7E] transition-all shadow-lg text-lg flex items-center justify-center space-x-2"
                >
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.038 3.284l-.569 2.103 2.152-.565c.955.51 1.927.817 3.141.817 3.181 0 5.767-2.587 5.768-5.766 0-3.181-2.587-5.767-5.768-5.767m4.711 8.112c-.2.533-1.162 1.012-1.604 1.083-.442.071-.97.101-2.994-.734-2.133-.878-3.488-3.041-3.595-3.183-.106-.142-.868-1.151-.868-2.193 0-1.042.544-1.554.738-1.766.194-.212.426-.265.567-.265.141 0 .283.001.408.006.133.006.312-.05.488.374.177.424.603 1.467.656 1.573.053.106.088.23.018.371-.07.141-.106.23-.212.353-.106.124-.224.277-.32.371-.106.106-.217.222-.093.435.124.212.55.908 1.182 1.472.812.723 1.495.946 1.708 1.052.212.106.336.088.46-.053.124-.141.53-.618.672-.829.141-.212.283-.177.477-.106.195.071 1.238.583 1.45.689.212.106.354.159.407.247.053.089.053.514-.147 1.047z"/>
                  </svg>
                  <span>Send via WhatsApp</span>
                </button>
                {submitted && (
                  <p className="text-center text-green-600 font-semibold animate-bounce mt-4">
                    Redirecting to WhatsApp...
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
