import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const metadata: Metadata = {
  title: 'Featured Projects & Portfolio',
  description:
    'Browse completed retail store branding, outdoor billboard campaigns, corporate signage, and exhibition fabrication projects by Global Advertising.',
  alternates: {
    canonical: '/projects',
  },
};

export default function ProjectsPage() {
  const categories = [
    "All", "Large Format", "Outdoor", "Corporate", "Retail", "Events", "Digital Printing", "Branding"
  ];

  const projects = [
    {
      id: 1,
      title: "Retail Store Branding",
      category: "SHOP BRANDING",
      image: "https://images.unsplash.com/photo-1600861194942-f883de0dfe96?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Outdoor Campaign",
      category: "LARGE FORMAT PRINTING",
      image: "/images/hero-showcase.jpg"
    },
    {
      id: 3,
      title: "Event Branding",
      category: "EXHIBITION",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 4,
      title: "Corporate Printing",
      category: "OFFSET PRINTING",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      title: "Product Catalogue",
      category: "DIGITAL PRINTING",
      image: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "Highway Hoarding",
      category: "LARGE FORMAT",
      image: "https://images.unsplash.com/photo-1559132297-b248a803e6cd?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
      <div className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
        <SectionHeader 
          title="Work that speaks before you do."
          description="Explore some of the advertising, printing and branding projects we have delivered for businesses across industries."
        />
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-16">
        {categories.map((cat, i) => (
          <button 
            key={i} 
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${i === 0 ? 'bg-brand-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <a href="https://behance.net" target="_blank" rel="noopener noreferrer" key={project.id} className="group relative rounded-3xl overflow-hidden cursor-pointer h-[400px]">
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
                <h3 className="text-2xl font-bold text-white pr-4">
                  {project.title}
                </h3>
                <div className="w-12 h-12 rounded-full bg-brand-blue flex-shrink-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                  <ExternalLink className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
      </div>
    </div>
    </>
  );
}
