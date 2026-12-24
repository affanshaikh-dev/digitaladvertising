import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { ImageFallback } from '../ui/ImageFallback';

export const WhyChooseUs = () => {
  const cards = [
    {
      id: "01",
      title: "Quality First",
      description: "High-quality materials, accurate colors and professional finishing.",
      image: "/images/Why businesses choose/Quality First.png",
    },
    {
      id: "02",
      title: "Modern Technology",
      description: "Advanced printing technology for consistent and detailed output.",
      image: "/images/Why businesses choose/Modern Technology.png",
    },
    {
      id: "03",
      title: "Fast Execution",
      description: "Efficient production processes for time-sensitive campaigns.",
      image: "/images/Why businesses choose/Fast Execution.png",
    },
    {
      id: "04",
      title: "Complete Solutions",
      description: "From printing to branding execution, everything under one roof.",
      image: "/images/Why businesses choose/Complete Solutions.png",
    }
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-brand-light/50">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader 
          title={<>Why businesses choose <br className="hidden md:block"/> Global Advertising</>}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8">
          {cards.map((card) => (
            <div 
              key={card.id}
              className="relative bg-white rounded-3xl p-8 pb-36 min-h-[360px] overflow-hidden border border-brand-border hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-300 group"
            >
              <div className="absolute inset-0 z-0 pointer-events-none">
                <ImageFallback
                  src={card.image}
                  alt={card.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="w-full h-full object-cover object-bottom transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-white/90 via-white/60 to-transparent" />
              </div>

              <div className="relative z-10">
                <div className="text-5xl font-black text-brand-navy/10 mb-6 group-hover:text-brand-blue/20 transition-colors">
                  {card.id}
                </div>
                <h3 className="text-2xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                  {card.title}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
