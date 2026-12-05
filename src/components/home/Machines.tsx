import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { ImageFallback } from '../ui/ImageFallback';

export const Machines = () => {
  const machines = [
    {
      id: 1,
      name: "Large Format Printer",
      technology: "Latex Technology",
      capability: "Up to 3.2m width",
      applications: "Outdoor Banners, Vehicle Wraps",
      image: "https://images.unsplash.com/photo-1612444530582-fc66184b1635?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      name: "UV Printer",
      technology: "UV Curing",
      capability: "Direct to rigid materials",
      applications: "Sunboard, Acrylic, Glass, Wood",
      image: "https://images.unsplash.com/photo-1598522325052-16e6d1fdd28c?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      name: "Digital Production Press",
      technology: "Digital Offset",
      capability: "High speed, high resolution",
      applications: "Brochures, Catalogues, Books",
      image: "https://images.unsplash.com/photo-1572901925345-7317929cd4be?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader 
          title={<>Technology behind <br className="hidden md:block"/> every impression.</>}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {machines.map((machine) => (
            <div key={machine.id} className="group rounded-3xl overflow-hidden border border-brand-border hover:shadow-xl transition-shadow bg-white">
              <div className="h-64 w-full overflow-hidden">
                <ImageFallback 
                  src={machine.image} 
                  alt={machine.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 grayscale group-hover:grayscale-0"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-brand-navy mb-4">{machine.name}</h3>
                <div className="space-y-3">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500 font-medium">Technology</span>
                    <span className="text-brand-navy font-semibold">{machine.technology}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500 font-medium">Capability</span>
                    <span className="text-brand-navy font-semibold">{machine.capability}</span>
                  </div>
                  <div className="flex justify-between pt-1">
                    <span className="text-gray-500 font-medium">Applications</span>
                    <span className="text-brand-navy font-semibold text-right max-w-[150px]">{machine.applications}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
