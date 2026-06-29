import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';
import { Instagram, Twitter } from 'lucide-react';

export default function Trainers() {
  return (
    <section id="trainers" className="py-24 bg-zinc-900 relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">Expert Trainers</h3>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
              MEET OUR TEAM
            </h2>
            <p className="text-zinc-400 text-lg">
              Our certified trainers are here to guide, motivate, and push you to achieve your absolute best.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {businessData.trainers.map((trainer, index) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-2xl mb-6">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent opacity-80" />
                
                {/* Social Links on Hover */}
                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-4 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <a href="#" className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-zinc-950 hover:bg-white transition-colors">
                    <Instagram size={20} />
                  </a>
                  <a href="#" className="w-10 h-10 rounded-full bg-yellow-500 flex items-center justify-center text-zinc-950 hover:bg-white transition-colors">
                    <Twitter size={20} />
                  </a>
                </div>
              </div>
              
              <div className="text-center">
                <h4 className="text-2xl font-bold text-white mb-1">{trainer.name}</h4>
                <p className="text-yellow-500 font-medium tracking-wide text-sm uppercase">{trainer.specialization}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
