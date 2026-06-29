import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';
import { ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80")',
        }}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-zinc-950 via-zinc-950/80 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-yellow-500 font-bold tracking-widest uppercase mb-4">Welcome to {businessData.name}</h2>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight tracking-tighter mb-6">
              TRANSFORM <br /> YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-500 to-yellow-300">BODY</span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 mb-10 max-w-2xl font-light leading-relaxed">
              Join the finest fitness center in Kolkata. Push your limits, achieve your goals, and become the best version of yourself.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="#plans" 
                className="inline-flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-400 text-zinc-950 px-8 py-4 rounded-full font-bold transition-all text-lg"
              >
                View Memberships
                <ChevronRight size={20} />
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center gap-2 bg-transparent border-2 border-zinc-700 hover:border-zinc-500 text-white px-8 py-4 rounded-full font-bold transition-all text-lg"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
