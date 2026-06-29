import React from 'react';
import { businessData } from '../data';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#" className="inline-block mb-6">
              <span className="text-3xl font-black text-white tracking-tighter">
                FIT<span className="text-yellow-500">ZONE</span>
              </span>
            </a>
            <p className="text-zinc-400 mb-6 font-light">
              Transforming lives through fitness. Join the most premium gym in Kolkata and achieve your dream physique.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-yellow-500 hover:bg-zinc-800 transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-yellow-500 hover:bg-zinc-800 transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-yellow-500 hover:bg-zinc-800 transition-colors">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-3 text-zinc-400">
              <li><a href="#home" className="hover:text-yellow-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-yellow-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-yellow-500 transition-colors">Services</a></li>
              <li><a href="#plans" className="hover:text-yellow-500 transition-colors">Membership Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Support</h4>
            <ul className="space-y-3 text-zinc-400">
              <li><a href="#trainers" className="hover:text-yellow-500 transition-colors">Our Trainers</a></li>
              <li><a href="#gallery" className="hover:text-yellow-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-yellow-500 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-wider">Newsletter</h4>
            <p className="text-zinc-400 mb-4 font-light">Subscribe to get the latest fitness tips and offers.</p>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-zinc-900 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-yellow-500 border border-zinc-800 w-full"
              />
              <button 
                type="submit"
                className="bg-yellow-500 text-zinc-950 px-4 py-2 rounded-lg font-bold hover:bg-yellow-400 transition-colors"
              >
                Go
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-zinc-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} {businessData.name}. All rights reserved.
          </p>
          <p className="text-zinc-500 text-sm">
            Owned by <span className="text-zinc-400 font-medium">{businessData.owner}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
