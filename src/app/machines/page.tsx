import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { ImageFallback } from '@/components/ui/ImageFallback';
import { Cpu, CheckCircle2, Gauge, Layers } from 'lucide-react';

export const metadata = {
  title: "Our Machines & Technology | Global Advertising",
  description: "State-of-the-art printing machinery: Large format latex printers, UV flatbed printing, and digital production presses delivering unmatched precision and speed.",
};

const machines = [
  {
    id: 1,
    name: "Industrial Large Format Printer",
    technology: "Latex & Eco-Solvent Technology",
    capability: "Up to 3.2m seamless width",
    speed: "Up to 120 sqm/hr",
    resolution: "1200 x 1200 dpi",
    applications: "Outdoor Banners, Highway Hoardings, Vehicle Wraps, Building Facades",
    image: "https://images.unsplash.com/photo-1612444530582-fc66184b1635?auto=format&fit=crop&q=80&w=800",
    highlights: ["Odorless, eco-friendly prints", "Instant dry & ready for finishing", "Extreme UV & scratch resistance"]
  },
  {
    id: 2,
    name: "High-Precision UV Flatbed Printer",
    technology: "UV-LED Instant Curing",
    capability: "Direct-to-rigid substrates up to 100mm thick",
    speed: "Up to 80 sqm/hr",
    resolution: "1440 x 1440 dpi",
    applications: "Sunboard, Acrylic, Glass, Wood, Metal Sheets, Corrugated Plastic",
    image: "https://images.unsplash.com/photo-1598522325052-16e6d1fdd28c?auto=format&fit=crop&q=80&w=800",
    highlights: ["Vibrant white ink layer", "Embossed & textured print effects", "No lamination required"]
  },
  {
    id: 3,
    name: "Digital Offset Production Press",
    technology: "Digital ElectroInk Precision",
    capability: "High volume fast turnaround sheets",
    speed: "Up to 5,000 sheets/hr",
    resolution: "2400 x 2400 dpi",
    applications: "Brochures, Catalogues, Corporate Stationery, Packaging Prototypes",
    image: "https://images.unsplash.com/photo-1572901925345-7317929cd4be?auto=format&fit=crop&q=80&w=800",
    highlights: ["Exact Pantone matching", "Variable data printing support", "Ultra-fine typography definition"]
  }
];

export default function MachinesPage() {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[500px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10" />
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
        
        <div className="text-center mb-16">
          <SectionHeader 
            label="PRODUCTION FLEET"
            title="World-class machinery behind every single print."
            description="We invest heavily in the latest printing machinery to ensure color accuracy, microscopic detail, and rapid delivery for campaigns of any size."
            centered
          />
        </div>

        <div className="space-y-12 mb-20">
          {machines.map((machine, index) => (
            <div 
              key={machine.id}
              className={`bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
            >
              <div className="lg:col-span-5 h-[320px] lg:h-[420px] overflow-hidden relative">
                <ImageFallback 
                  src={machine.image} 
                  alt={machine.name} 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="lg:col-span-7 p-6 sm:p-10 lg:py-8 lg:pr-12">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-light text-brand-blue text-xs font-bold uppercase tracking-wider mb-4">
                  <Cpu className="w-3.5 h-3.5" /> {machine.technology}
                </div>
                
                <h3 className="text-2xl sm:text-3xl font-bold text-brand-navy mb-4">
                  {machine.name}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6 text-sm">
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 font-medium block text-xs mb-1">Substrate Capability</span>
                    <span className="font-semibold text-brand-navy flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-brand-blue" /> {machine.capability}
                    </span>
                  </div>
                  <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100">
                    <span className="text-gray-400 font-medium block text-xs mb-1">Production Speed</span>
                    <span className="font-semibold text-brand-navy flex items-center gap-1.5">
                      <Gauge className="w-4 h-4 text-brand-blue" /> {machine.speed}
                    </span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Key Applications</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{machine.applications}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {machine.highlights.map((h, i) => (
                    <span key={i} className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-700 bg-brand-light/70 px-3 py-1.5 rounded-lg">
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue" /> {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-navy rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Have specific print specifications or custom substrates?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
            Our engineering team can evaluate your artwork, test substrate compatibility, and deliver samples.
          </p>
          <Button href="/get-a-quote" variant="primary" className="px-8 py-3.5">
            Request Machine Proofing
          </Button>
        </div>
      </div>
    </>
  );
}
