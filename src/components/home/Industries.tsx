import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { ImageFallback } from '../ui/ImageFallback';
import { Building2, ShoppingBag, Calendar, Briefcase, Utensils, GraduationCap, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export const Industries = () => {
  const industries = [
    {
      id: "real-estate",
      title: "Real Estate",
      description: "Site branding, hoardings, banners and property marketing.",
      icon: <Building2 className="w-6 h-6" />,
      image: "/images/Industries We Serve/Real Estate.png"
    },
    {
      id: "retail",
      title: "Retail & Showrooms",
      description: "Store branding, displays and promotional graphics.",
      icon: <ShoppingBag className="w-6 h-6" />,
      image: "/images/Industries We Serve/Retail & Showrooms.png"
    },
    {
      id: "events",
      title: "Events & Exhibitions",
      description: "Standees, backdrops, signage and event branding.",
      icon: <Calendar className="w-6 h-6" />,
      image: "/images/Industries We Serve/Events & Exhibitions.png"
    },
    {
      id: "corporate",
      title: "Corporate",
      description: "Business stationery, reports, brochures and branding.",
      icon: <Briefcase className="w-6 h-6" />,
      image: "/images/Industries We Serve/Corporate.png"
    },
    {
      id: "restaurants",
      title: "Restaurants & Hospitality",
      description: "Menus, signage, promotional graphics and displays.",
      icon: <Utensils className="w-6 h-6" />,
      image: "/images/Industries We Serve/Restaurants & Hospitality.png"
    },
    {
      id: "education",
      title: "Education",
      description: "Student IDs, certificates, brochures and event materials.",
      icon: <GraduationCap className="w-6 h-6" />,
      image: "/images/Industries We Serve/Education.png"
    },
    {
      id: "healthcare",
      title: "Healthcare",
      description: "Hospital signage, brochures, ID cards and promotional materials.",
      icon: <HeartPulse className="w-6 h-6" />,
      image: "/images/Industries We Serve/Healthcare.png"
    }
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-brand-light/30">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader 
          title="Built for every industry."
          centered
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
          {industries.map((industry) => (
            <Link 
              href={`/industries/${industry.id}`}
              key={industry.id} 
              className="bg-white rounded-3xl border border-brand-border hover:shadow-lg hover:border-brand-blue/30 group transition-all duration-300 flex flex-col overflow-hidden"
            >
              <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                <ImageFallback
                  src={industry.image}
                  alt={industry.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-4 w-11 h-11 rounded-xl bg-white/95 backdrop-blur-sm flex items-center justify-center text-brand-navy group-hover:bg-brand-blue group-hover:text-white transition-colors shadow-sm">
                  {industry.icon}
                </div>
              </div>
              <div className="p-6 flex-1">
                <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">
                  {industry.title}
                </h3>
                <p className="text-gray-600 text-sm group-hover:text-gray-900 transition-colors">
                  {industry.description}
                </p>
              </div>
            </Link>
          ))}
          <Link 
            href="/industries"
            className="bg-brand-navy p-8 rounded-3xl border border-brand-navy hover:bg-brand-blue hover:border-brand-blue group transition-all duration-300 flex flex-col items-center justify-center text-center min-h-[260px]"
          >
            <h3 className="text-xl font-bold text-white mb-2">
              View All Industries
            </h3>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center mt-4">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};
