import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-pastrify-brown py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <a href="#" className="font-serif text-2xl font-bold tracking-tight text-pastrify-red block mb-4">
          Pastrify<span className="text-white">.</span>
        </a>
        <p className="text-white/40 text-sm">
          &copy; {new Date().getFullYear()} Pastrify Foods. All rights reserved. <br />
          Crafted with love and tradition.
        </p>
      </div>
    </footer>
  );
};