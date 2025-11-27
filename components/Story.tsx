import React from 'react';
import { Section } from './ui/Section';

export const Story: React.FC = () => {
  return (
    <Section id="story-interlude" className="bg-pastrify-red py-32 text-center">
      <div className="max-w-4xl mx-auto px-6">
        <p className="font-serif text-3xl md:text-5xl text-pastrify-cream leading-tight">
          "Where quality meets authenticity flavours <br /> that feel like home."
        </p>
        <div className="mt-8 w-16 h-1 bg-pastrify-cream/30 mx-auto"></div>
      </div>
    </Section>
  );
};