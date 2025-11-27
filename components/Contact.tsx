import React from 'react';
import { Section } from './ui/Section';
import { Mail, Phone, Instagram } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <Section id="contact" className="bg-pastrify-cream border-t border-pastrify-brown/10">
      <div className="max-w-4xl mx-auto bg-white p-12 md:p-20 shadow-2xl text-center border border-pastrify-brown/5 relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-pastrify-red"></div>
        
        <h2 className="font-serif text-4xl md:text-6xl text-pastrify-brown mb-4">Contact Us</h2>
        <div className="w-24 h-[1px] bg-pastrify-red mx-auto mb-12"></div>
        
        <div className="grid gap-12">
          
          <div className="space-y-2">
            <div className="flex justify-center mb-4">
              <Mail className="text-pastrify-red w-8 h-8" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-pastrify-brown/60">Email Address</p>
            <a href="mailto:pastrifyfoods@gmail.com" className="block font-serif text-2xl md:text-3xl text-pastrify-brown hover:text-pastrify-red transition-colors">
              pastrifyfoods@gmail.com
            </a>
          </div>

          <div className="space-y-2">
             <div className="flex justify-center mb-4">
              <Phone className="text-pastrify-red w-8 h-8" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-pastrify-brown/60">Phone Numbers</p>
            <p className="font-serif text-2xl md:text-3xl text-pastrify-brown">
              99466 29442 <span className="text-pastrify-red/30 mx-2">|</span> 62381 02094
            </p>
          </div>

          <div className="space-y-2">
             <div className="flex justify-center mb-4">
              <Instagram className="text-pastrify-red w-8 h-8" />
            </div>
            <p className="text-xs uppercase tracking-[0.2em] text-pastrify-brown/60">Instagram</p>
            <a href="https://instagram.com/pastrify.in" target="_blank" rel="noopener noreferrer" className="block font-serif text-2xl md:text-3xl text-pastrify-brown hover:text-pastrify-red transition-colors">
              @pastrify.in
            </a>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-pastrify-brown/10">
          <p className="font-sans text-pastrify-brown/50 text-sm">
            Kerala, India. Delivering tradition globally.
          </p>
        </div>
      </div>
    </Section>
  );
};