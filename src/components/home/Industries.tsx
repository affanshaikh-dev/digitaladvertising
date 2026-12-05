import React from 'react';
import { SectionHeader } from '../ui/SectionHeader';
import { Building2, ShoppingBag, Calendar, Briefcase, Utensils, GraduationCap, HeartPulse } from 'lucide-react';
import Link from 'next/link';

export const Industries = () => {
  const industries = [
    {
      id: "real-estate",
      title: "Real Estate",
      description: "Site branding, hoardings, banners and property marketing.",
      icon: <Building2 className="w-8 h-8" />
    },
    {
      id: "retail",
      title: "Retail & Showrooms",
      description: "Store branding, displays and promotional graphics.",
      icon: <ShoppingBag className="w-8 h-8" />
    },
    {
      id: "events",
      title: "Events & Exhibitions",
      description: "Standees, backdrops, signage and event branding.",
      icon: <Calendar className="w-8 h-8" />
    },
    {
      id: "corporate",
      title: "Corporate",
      description: "Business stationery, reports, brochures and branding.",
      icon: <Briefcase className="w-8 h-8" />
    },
    {
      id: "restaurants",
      title: "Restaurants & Hospitality",
      description: "Menus, signage, promotional graphics and displays.",
      icon: <Utensils className="w-8 h-8" />
    },
    {
      id: "education",
      title: "Education",
      description: "Student IDs, certificates, brochures and event materials.",
      icon: <GraduationCap className="w-8 h-8" />
    },
    {
      id: "healthcare",
      title: "Healthcare",
      description: "Hospital signage, brochures, ID cards and promotional materials.",
      icon: <HeartPulse className="w-8 h-8" />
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
              className="bg-white p-8 rounded-3xl border border-brand-border hover:shadow-lg hover:border-brand-blue/30 group transition-all duration-300 flex flex-col items-start"
            >
              <div className="w-16 h-16 rounded-2xl bg-brand-light flex items-center justify-center text-brand-navy group-hover:bg-brand-blue group-hover:text-white transition-colors mb-6">
                {industry.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">
                {industry.title}
              </h3>
              <p className="text-gray-600 group-hover:text-gray-900 transition-colors">
                {industry.description}
              </p>
            </Link>
          ))}
          <Link 
            href="/industries"
            className="bg-brand-navy p-8 rounded-3xl border border-brand-navy hover:bg-brand-blue hover:border-brand-blue group transition-all duration-300 flex flex-col items-center justify-center text-center"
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
