import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">Gym Gallery</h3>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
              TAKE A TOUR
            </h2>
            <p className="text-zinc-400 text-lg">
              Explore our state-of-the-art facilities and equipment designed to give you the best workout experience.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {businessData.gallery.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative overflow-hidden rounded-xl group aspect-square"
            >
              <img 
                src={image} 
                alt={`Gym image ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-yellow-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
