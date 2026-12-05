import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';

export const WhyChooseUs = () => {
  const cards = [
    {
      id: "01",
      title: "Quality First",
      description: "High-quality materials, accurate colors and professional finishing."
    },
    {
      id: "02",
      title: "Modern Technology",
      description: "Advanced printing technology for consistent and detailed output."
    },
    {
      id: "03",
      title: "Fast Execution",
      description: "Efficient production processes for time-sensitive campaigns."
    },
    {
      id: "04",
      title: "Complete Solutions",
      description: "From printing to branding execution, everything under one roof."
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
              className="bg-white rounded-3xl p-8 border border-brand-border hover:-translate-y-2 hover:shadow-xl hover:shadow-brand-blue/5 transition-all duration-300 group"
            >
              <div className="text-5xl font-black text-gray-100 mb-8 group-hover:text-brand-blue/10 transition-colors">
                {card.id}
              </div>
              <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-blue transition-colors">
                {card.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
