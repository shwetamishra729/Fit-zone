import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';
import { CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <motion.img 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80" 
                alt="Gym weights" 
                className="rounded-2xl w-full h-64 object-cover mt-8"
              />
              <motion.img 
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80" 
                alt="Gym workout" 
                className="rounded-2xl w-full h-64 object-cover mb-8"
              />
            </div>
            {/* Decoration */}
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-yellow-500/20 blur-[100px] rounded-full" />
          </div>

          {/* Text Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">About Us</h3>
              <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
                MORE THAN JUST A GYM. <br /> IT'S A LIFESTYLE.
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                {businessData.about}
              </p>

              <div className="space-y-4 mb-10">
                {[
                  "Certified & Experienced Trainers",
                  "Modern & Advanced Equipment",
                  "Personalized Workout Plans",
                  "Friendly & Motivating Environment"
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2 className="text-yellow-500" size={24} />
                    <span className="text-zinc-300 font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-6 p-6 bg-zinc-900 rounded-2xl border border-zinc-800">
                <div className="w-16 h-16 rounded-full bg-zinc-800 overflow-hidden flex items-center justify-center border-2 border-yellow-500">
                   <img src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop" alt={businessData.owner} className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="text-white font-bold text-lg">{businessData.owner}</p>
                  <p className="text-yellow-500 text-sm font-medium">Founder & Owner</p>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
