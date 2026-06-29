import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';
import { Phone, MapPin, Mail, Clock, MessageCircle } from 'lucide-react';

export default function Contact() {
  const whatsappUrl = `https://wa.me/${businessData.phone.replace(/[^0-9]/g, '')}`;
  const callUrl = `tel:${businessData.phone}`;
  
  // Generic map embed for Kolkata
  const mapUrl = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117925.33439927716!2d88.2649504886617!3d22.535406374528357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02771346ae015d%3A0xb51bc1ab523f4963!2sPark%20Street%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin`;

  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">Contact Us</h3>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
                GET IN TOUCH
              </h2>
              <p className="text-zinc-400 text-lg mb-10">
                Ready to start your fitness journey? Visit us or get in touch. Our team is ready to help you achieve your goals.
              </p>

              <div className="space-y-6 mb-10">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Location</h4>
                    <p className="text-zinc-400">{businessData.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Working Hours</h4>
                    {businessData.workingHours.map((hours, index) => (
                      <p key={index} className="text-zinc-400">
                        <span className="font-medium text-zinc-300">{hours.days}:</span> {hours.hours}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Phone</h4>
                    <p className="text-zinc-400">{businessData.displayPhone}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center text-yellow-500 flex-shrink-0">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold mb-1">Email</h4>
                    <p className="text-zinc-400">{businessData.email}</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={callUrl}
                  className="flex-1 flex items-center justify-center gap-2 bg-white hover:bg-zinc-200 text-zinc-950 px-6 py-4 rounded-xl font-bold transition-colors text-lg"
                >
                  <Phone size={20} />
                  Call Now
                </a>
                <a 
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-4 rounded-xl font-bold transition-colors text-lg"
                >
                  <MessageCircle size={20} />
                  WhatsApp
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="h-full min-h-[400px] rounded-2xl overflow-hidden border border-zinc-800"
          >
            <iframe 
              src={mapUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
