import React from 'react';
import Link from 'next/link';
import { ImageFallback } from '@/components/ui/ImageFallback';
import { ArrowUpRight } from 'lucide-react';

export const metadata = {
  title: "Industries We Serve | Global Advertising",
  description: "Explore how Global Advertising provides tailored digital printing, outdoor campaigns, and branding solutions for real estate, retail, events, corporate, and more.",
};

const industries = [
  {
    id: "real-estate",
    title: "Real Estate",
    description: "Site branding, hoardings, and premium property marketing materials designed to sell.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "retail",
    title: "Retail & Showrooms",
    description: "Immersive in-store graphics, window displays, and complete shop branding.",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "events",
    title: "Events & Exhibitions",
    description: "High-impact standees, backdrops, and wayfinding signage for large scale events.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "corporate",
    title: "Corporate",
    description: "Professional business stationery, custom wallpaper, and office branding solutions.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "restaurants",
    title: "Restaurants & Hospitality",
    description: "Durable backlit menus, table standees, and ambient wall graphics.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "education",
    title: "Education",
    description: "Campus wayfinding, student lanyards, ID cards, and promotional banners.",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description: "Compliance-ready hospital signage, informational brochures, and ID badges.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
  }
];

export default function IndustriesPage() {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[500px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10" />
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
        
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-bold tracking-wider text-brand-blue mb-2 block">
            Specialized Sectors
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium text-brand-navy mb-6 tracking-tight">
            Industries We Serve
          </h1>
          <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto">
            Every sector has distinct physical branding challenges. Explore how our printing technology and material science solve them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {industries.map((industry) => (
            <Link 
              key={industry.id}
              href={`/industries/${industry.id}`}
              className="group relative h-[380px] rounded-[32px] overflow-hidden flex flex-col justify-end transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 block"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <ImageFallback 
                  src={industry.image} 
                  alt={industry.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/50 to-transparent z-10 opacity-90 group-hover:opacity-95 transition-opacity" />
              
              {/* Content */}
              <div className="relative z-20 p-8">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-brand-blue transition-colors">
                    {industry.title}
                  </h3>
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-brand-blue transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed max-w-[90%]">
                  {industry.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
