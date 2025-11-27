import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Story } from './components/Story';
import { Products } from './components/Products';
import { Catalogue } from './components/Catalogue';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-pastrify-cream">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Story />
        <About />
        <Products />
        <Catalogue />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;