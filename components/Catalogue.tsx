import React from 'react';
import { Section } from './ui/Section';
import { Download, ArrowRight } from 'lucide-react';

export const Catalogue: React.FC = () => {
  return (
    <Section id="catalogue" className="bg-pastrify-brown text-pastrify-cream">
      <div className="flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto gap-12">
        
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="font-serif text-4xl md:text-6xl text-pastrify-cream">
            The Full <br /> <span className="italic text-pastrify-beige opacity-70">Experience.</span>
          </h2>
          <p className="text-pastrify-cream/60 text-lg font-light max-w-md">
            Download our complete catalogue to explore the entire range, including bulk ordering details and nutritional information.
          </p>
          <button className="inline-flex items-center gap-3 bg-pastrify-red text-white px-8 py-4 rounded-none font-medium text-lg hover:bg-white hover:text-pastrify-red transition-all duration-300 mt-4 group">
            <span>Download Catalogue</span>
            <Download size={20} className="group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        <div className="md:w-1/2 relative">
          {/* Abstract representation of the catalogue pages */}
          <div className="relative w-64 h-80 md:w-80 md:h-96 bg-pastrify-cream shadow-2xl rotate-3 mx-auto border border-white/10 flex items-center justify-center">
             <div className="text-center">
               <h3 className="font-serif text-3xl text-pastrify-red font-bold">PASTRIFY</h3>
               <p className="text-xs uppercase tracking-[0.3em] text-pastrify-brown mt-2">Catalogue</p>
             </div>
             {/* Decorative lines */}
             <div className="absolute top-4 left-4 right-4 h-[1px] bg-pastrify-brown/20"></div>
             <div className="absolute bottom-4 left-4 right-4 h-[1px] bg-pastrify-brown/20"></div>
          </div>
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-64 h-80 md:w-80 md:h-96 bg-pastrify-cream/10 border border-white/20 -rotate-6 -z-10"></div>
        </div>

      </div>
    </Section>
  );
};