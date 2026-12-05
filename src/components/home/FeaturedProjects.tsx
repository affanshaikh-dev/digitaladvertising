import React from 'react';
import Link from 'next/link';
import { SectionHeader } from '../ui/SectionHeader';
import { ArrowRight } from 'lucide-react';
import { ImageFallback } from '../ui/ImageFallback';

export const FeaturedProjects = () => {
  const projects = [
    {
      id: 1,
      title: "Retail Store Branding",
      category: "SHOP BRANDING",
      image: "https://images.unsplash.com/photo-1600861194942-f883de0dfe96?auto=format&fit=crop&q=80&w=1200",
      className: "col-span-1 md:col-span-2 row-span-2 h-[400px] md:h-full"
    },
    {
      id: 2,
      title: "Outdoor Campaign",
      category: "LARGE FORMAT PRINTING",
      image: "/images/hero-showcase.jpg",
      className: "col-span-1 h-[240px]"
    },
    {
      id: 3,
      title: "Event Branding",
      category: "EXHIBITION",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800",
      className: "col-span-1 h-[240px]"
    },
    {
      id: 4,
      title: "Corporate Printing",
      category: "OFFSET PRINTING",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
      className: "col-span-1 md:col-span-2 h-[240px]"
    }
  ];

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-brand-black">
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <SectionHeader 
            title={<>Work that speaks <br className="hidden md:block"/> before you do.</>}
            description="Explore some of the advertising, printing and branding projects we have delivered for businesses across industries."
            dark
          />
          <Link href="/projects" className="text-white hover:text-brand-blue flex items-center gap-2 font-semibold transition-colors pb-10">
            View All Projects <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {projects.map((project) => (
            <div 
              key={project.id} 
              className={`group relative rounded-3xl overflow-hidden cursor-pointer ${project.className}`}
            >
              <ImageFallback 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="absolute bottom-0 left-0 p-8 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-brand-blue text-sm font-bold tracking-wider uppercase mb-2 block">
                  {project.category}
                </span>
                <div className="flex justify-between items-end">
                  <h3 className="text-2xl md:text-3xl font-bold text-white">
                    {project.title}
                  </h3>
                  <div className="w-12 h-12 rounded-full bg-brand-blue flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                    <ArrowRight className="w-5 h-5 text-white" />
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
