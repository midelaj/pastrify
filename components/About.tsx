import React from "react";
import { Section } from "./ui/Section";
import about from "@/assets/aboutImg.png";

export const About: React.FC = () => {
  return (
    <Section id="about" className="bg-pastrify-cream">
      <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start">
        {/* Left: Title */}
        <div className="md:w-1/3 md:sticky md:top-32">
          <h2 className="font-serif text-6xl md:text-7xl text-pastrify-red mb-6 leading-[0.9]">
            About <br /> <span className="italic text-pastrify-brown">us.</span>
          </h2>
          <div className="h-[1px] w-24 bg-pastrify-brown/30 my-8"></div>
          <img
            // src="https://images.unsplash.com/photo-1606756678227-2c1b721865c6?q=80&w=1000&auto=format&fit=crop"
            src={about}
            alt="Cookies and Tea"
            className="w-full aspect-[4/5] object-cover rounded-sm shadow-xl grayscale-[10%] sepia-[10%]"
          />
        </div>

        {/* Right: Content from PDF Page 3 */}
        <div className="md:w-2/3 space-y-12">
          <div className="prose prose-xl prose-brown font-light">
            <p className="text-pastrify-brown/90 leading-loose text-justify">
              <span className="font-serif text-pastrify-red font-bold text-2xl">
                Pastrify
              </span>{" "}
              is committed to delivering premium, artisan-crafted delicacies
              rooted in authentic Kerala and Malabari traditions. Our product
              range includes Meat With Dates Pickle, Ooty Varkey, Kunafa Halwa,
              and Tender Coconut Halwa—each prepared using high-quality
              ingredients and precise, hygienic processes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/40 p-8 border border-pastrify-brown/5 backdrop-blur-sm">
              <h3 className="font-serif text-2xl text-pastrify-red mb-4">
                Our Goal
              </h3>
              <p className="text-pastrify-brown/80 leading-relaxed">
                To bring customers products that are both trustworthy and
                enjoyable. Each item is developed with attention to detail—from
                ingredient selection to final packaging.
              </p>
            </div>
            <div className="bg-white/40 p-8 border border-pastrify-brown/5 backdrop-blur-sm">
              <h3 className="font-serif text-2xl text-pastrify-red mb-4">
                Our Promise
              </h3>
              <p className="text-pastrify-brown/80 leading-relaxed">
                To ensure safety, consistency, and long-lasting freshness.
                Pastrify continues to refine its processes, embrace innovation,
                and uphold high standards.
              </p>
            </div>
          </div>

          <div className="relative mt-8">
            <p className="font-serif text-3xl md:text-4xl text-pastrify-brown leading-tight italic opacity-90">
              "Every product reflects the reliability and quality our brand
              stands for."
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};
