import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';
import { Dumbbell, Activity, Users, HeartPulse, Sparkles, Apple } from 'lucide-react';

const serviceIcons = {
  "Weight Training": Dumbbell,
  "Cardio": Activity,
  "Personal Training": Users,
  "Zumba Classes": Sparkles,
  "Yoga": HeartPulse,
  "Nutrition Guidance": Apple
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-zinc-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">Our Services</h3>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
              EVERYTHING YOU NEED
            </h2>
            <p className="text-zinc-400 text-lg">
              We offer a comprehensive range of fitness programs designed to help you achieve your specific goals, no matter your current fitness level.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businessData.services.map((service, index) => {
            const Icon = serviceIcons[service as keyof typeof serviceIcons] || Activity;
            return (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-950 p-8 rounded-2xl border border-zinc-800 hover:border-yellow-500/50 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 group-hover:-rotate-12 duration-500">
                  <Icon size={120} className="text-white" />
                </div>
                
                <div className="w-14 h-14 bg-zinc-900 text-yellow-500 rounded-xl flex items-center justify-center mb-6 relative z-10 border border-zinc-800 group-hover:bg-yellow-500 group-hover:text-zinc-950 transition-colors duration-300">
                  <Icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-white mb-3 relative z-10">{service}</h4>
                <p className="text-zinc-400 relative z-10 font-light leading-relaxed">
                  Join our specialized {service.toLowerCase()} sessions led by expert instructors to maximize your results.
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
