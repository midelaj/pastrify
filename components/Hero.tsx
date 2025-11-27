import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import about from "@/assets/aboutImg.png"

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-pastrify-cream">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          // Using a placeholder that resembles the PDF cover (coffee + pastry)
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=2072&auto=format&fit=crop"
          alt="Artisan Baking Background"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-pastrify-cream/80 via-pastrify-cream/60 to-pastrify-cream"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold text-pastrify-red mb-2 tracking-tight">
            PASTRIFY
          </h1>
          <p className="text-xl md:text-2xl text-white drop-shadow-md md:text-pastrify-brown font-light tracking-[0.3em] uppercase mb-12">
            Flavours Redefined
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="space-y-6"
        >
          <h2 className="font-serif text-4xl md:text-6xl text-pastrify-brown/90">
            CRAFTED <span className="text-pastrify-brown/60 text-3xl md:text-5xl align-middle px-2 font-sans italic">with</span> LOVE
          </h2>
          
          <p className="font-sans text-lg md:text-xl text-pastrify-brown/80 max-w-lg mx-auto leading-relaxed">
            Where quality meets authenticity flavours <br className="hidden md:block"/> that feels like home.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-12"
        >
          <a
            href="#products"
            className="inline-block bg-pastrify-red text-pastrify-cream px-10 py-4 rounded-none border border-pastrify-red hover:bg-transparent hover:text-pastrify-red transition-all duration-300 font-serif text-lg tracking-widest uppercase"
          >
            Explore Collection
          </a>
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-pastrify-brown/50"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <ChevronDown size={32} strokeWidth={1} />
      </motion.div>
    </section>
  );
};