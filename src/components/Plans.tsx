import React from 'react';
import { motion } from 'motion/react';
import { businessData } from '../data';
import { CheckCircle2 } from 'lucide-react';

export default function Plans() {
  return (
    <section id="plans" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-500/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h3 className="text-yellow-500 font-bold tracking-widest uppercase mb-2">Membership Plans</h3>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6">
              CHOOSE YOUR PLAN
            </h2>
            <p className="text-zinc-400 text-lg">
              Flexible membership options designed to fit your fitness goals and budget. No hidden fees.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {businessData.plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-zinc-900 rounded-3xl p-8 border ${
                plan.recommended 
                  ? 'border-yellow-500 shadow-2xl shadow-yellow-500/10 scale-100 md:scale-105 z-10' 
                  : 'border-zinc-800 scale-100'
              } flex flex-col`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-yellow-500 text-zinc-950 font-bold px-4 py-1 rounded-full text-sm uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h4 className="text-xl font-bold text-white mb-2">{plan.name}</h4>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-2xl font-bold text-zinc-400">₹</span>
                  <span className="text-5xl font-black text-white">{plan.price}</span>
                  <span className="text-zinc-400 font-medium">/{plan.duration}</span>
                </div>
              </div>

              <div className="flex-grow space-y-4 mb-8">
                {plan.features.map((feature, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="text-yellow-500 flex-shrink-0 mt-0.5" size={20} />
                    <span className="text-zinc-300 font-light">{feature}</span>
                  </div>
                ))}
              </div>

              <a 
                href={`https://wa.me/${businessData.phone.replace(/[^0-9]/g, '')}?text=Hi, I am interested in the ${plan.name} membership plan at ${businessData.name}.`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full text-center py-4 rounded-xl font-bold transition-all ${
                  plan.recommended
                    ? 'bg-yellow-500 hover:bg-yellow-400 text-zinc-950'
                    : 'bg-zinc-800 hover:bg-zinc-700 text-white'
                }`}
              >
                Select {plan.name}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
