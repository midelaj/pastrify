import React from "react";
import { Section } from "./ui/Section";
import { Product } from "../types";
import { motion } from "framer-motion";
import varky from "@/assets/varkeyTwo.jpeg";
import beef from "@/assets/beef.jpeg";
import halve from "@/assets/halva.jpeg";
import coconut from "@/assets/coconut.png";
import kunafa from "@/assets/kunafa.png";

const products: Product[] = [
  {
    id: "ooty-varkey",
    name: "Ooty Varkey",
    description: "Iconic snack born in the Nilgiri hills.",
    longDescription:
      "Ooty Varkey is the iconic snack born in the Nilgiri hills - made with pure ingredients and a legacy of flavour. One bite and you'll know why it's loved across generations. A taste that instantly takes you back to the hills of Ooty.",
    features: [
      "3-month shelf life",
      "Perfect crispness",
      "Purity, texture, and tradition",
    ],
    shelfLife: "3 Months",
    image: varky,
    tags: ["Iconic", "Crispy"],
  },
  {
    id: "meat-dates-pickle",
    name: "Meat With Dates Pickle",
    description:
      "Artisanal creation blending premium beef with luscious dates.",
    longDescription:
      "An artisanal creation blending premium cuts of beef with luscious dates and a medley of traditional spices. Our Beef Dates Pickle delivers a harmonious fusion of bold and sweet — an unforgettable taste experience that speaks of heritage, quality, and excellence.",
    features: [
      "6-month shelf life",
      "Bold fusion of heat & sweet",
      "Authentic Malabari seasoning",
    ],
    shelfLife: "6 Months",
    image: beef,
    tags: ["Artisanal", "Spicy-Sweet"],
  },
  {
    id: "tender-coconut-halwa",
    name: "Tender Coconut Halwa",
    description: "Elegance meets indulgence in every bite.",
    longDescription:
      "Elegance meets indulgence in every bite of our tender coconut halwa. Soft, smooth, and naturally luxurious, it delivers a refined sweetness that feels gentle yet unforgettable. A dessert crafted for those who appreciate subtle richness.",
    features: ["40-day shelf life", "Soft & Smooth", "Refined Taste"],
    shelfLife: "40 Days",
    image: coconut,
    tags: ["Luxurious", "Dessert"],
  },
  {
    id: "kunafa-halwa",
    name: "Kunafa Halwa",
    description: "Crispy layers, nutty richness, and delicate sweetness.",
    longDescription:
      "Kunafa Halwa blends crispy layers, nutty richness, and delicate sweetness for a truly luxurious dessert experience. Each bite offers a beautiful harmony of textures delightfully crisp on the outside and irresistibly smooth within.",
    features: ["40-day shelf life", "Crispy & Smooth", "Nutty Richness"],
    shelfLife: "40 Days",
    image: kunafa,
    tags: ["Exotic", "Fusion"],
  },
];

export const Products: React.FC = () => {
  return (
    <Section id="products" className="bg-pastrify-cream">
      <div className="text-center mb-24">
        <h2 className="font-serif text-5xl md:text-7xl text-pastrify-red mb-6">
          Our Collection
        </h2>
        <p className="font-sans text-pastrify-brown/70 tracking-widest uppercase text-sm">
          Taste the Tradition
        </p>
      </div>

      <div className="space-y-32">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className={`flex flex-col ${
              index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
            } gap-12 md:gap-20 items-center`}
          >
            {/* Image Side */}
            <div className="w-full md:w-1/2 relative group">
              <div className="aspect-[4/5] overflow-hidden bg-white p-4 shadow-2xl rotate-1 transition-transform duration-500 group-hover:rotate-0">
                <div className="w-full h-full overflow-hidden border border-pastrify-brown/10 relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* Subtle Grain Overlay */}
                  <div className="absolute inset-0 bg-pastrify-brown/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 md:-right-12 bg-white p-6 shadow-xl border border-pastrify-brown/5 hidden md:block z-10">
                <p className="font-serif text-pastrify-red text-4xl">
                  {product.shelfLife}
                </p>
                <p className="text-xs uppercase tracking-widest text-pastrify-brown/60 mt-1">
                  Shelf Life
                </p>
              </div>
            </div>

            {/* Content Side */}
            <div className="w-full md:w-1/2 space-y-8">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold tracking-[0.2em] text-pastrify-red uppercase border border-pastrify-red px-3 py-1">
                  {product.tags[0]}
                </span>
                <div className="h-[1px] bg-pastrify-red/20 flex-grow"></div>
              </div>

              <h3 className="font-serif text-5xl md:text-6xl text-pastrify-brown leading-none">
                {product.name}
              </h3>

              <div className="w-full md:block hidden h-[1px] bg-pastrify-brown/20 w-24"></div>

              <p className="text-lg md:text-xl text-pastrify-brown/80 leading-relaxed font-light">
                {product.longDescription}
              </p>

              <div className="pt-6 border-t border-pastrify-brown/10">
                <ul className="grid grid-cols-1 gap-3">
                  {product.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-3 text-pastrify-brown font-serif italic text-lg"
                    >
                      <span className="w-1.5 h-1.5 bg-pastrify-red rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-pastrify-red border-b border-pastrify-red pb-1 hover:text-pastrify-brown hover:border-pastrify-brown transition-colors"
                >
                  <span className="uppercase tracking-widest text-sm font-bold">
                    Inquire Now
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};
