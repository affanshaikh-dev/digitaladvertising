import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Star, Quote } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const metadata = {
  title: "Client Testimonials & Reviews | Global Advertising",
  description: "Read real reviews and feedback from enterprise partners, retail founders, and event managers who rely on Global Advertising.",
};

const allTestimonials = [
  {
    id: 1,
    quote: "As a multi-store retailer, our brand consistency is vital. Partnering with Global Advertising was a game-changer. They developed tailored store signage that not only elevated our visual presence but significantly boosted foot traffic.",
    name: "Sarah Jenkins",
    role: "CEO of Nexus Retail",
    sector: "Retail",
    rating: 5,
    avatar: "/images/avatar-placeholder.svg"
  },
  {
    id: 2,
    quote: "What I appreciate most is their absolute dedication to deadlines. We operate in high-pressure exhibition timelines, and they always deliver flawless standees and backdrops ahead of schedule. Truly invaluable partners.",
    name: "David Chen",
    role: "Founder of Horizon",
    sector: "Technology",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    quote: "Their large format outdoor printing is completely unmatched. The vivid colors on our highway hoardings have withstood blazing sun and harsh rain without any fading. Highly recommended for outdoor advertising.",
    name: "Michael Torres",
    role: "Director at TechSummit",
    sector: "Events",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 4,
    quote: "We needed complete corporate headquarters branding in under 72 hours. Global Advertising delivered custom wall decals, directional signage, and reception acrylic boards without a single flaw. Brilliant service.",
    name: "Emma Wilson",
    role: "Marketing Head",
    sector: "Corporate",
    rating: 5,
    avatar: "/images/avatar-placeholder.svg"
  },
  {
    id: 5,
    quote: "From substrate advice to color proofing, their technical knowledge is second to none. Our restaurant group now uses them exclusively for all illuminated backlit menus and point-of-sale displays.",
    name: "Carlos Mendez",
    role: "Operations Director",
    sector: "Hospitality",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 6,
    quote: "Reliable, transparent pricing, and superb material quality. We've scaled our property site hoardings across three cities with them seamlessly.",
    name: "Priya Sharma",
    role: "Head of Marketing",
    sector: "Real Estate",
    rating: 5,
    avatar: "/images/avatar-placeholder.svg"
  }
];

export default function TestimonialsPage() {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[500px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10" />
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
        
        <div className="text-center mb-16">
          <SectionHeader 
            label="CLIENT VOICES"
            title="Real stories from the brands we elevate every day."
            description="Discover why businesses trust Global Advertising for high-precision printing, signage, and physical brand experiences."
            centered
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {allTestimonials.map((t) => (
            <div 
              key={t.id}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:border-brand-blue/20 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-blue bg-brand-light px-2.5 py-1 rounded-full">
                    {t.sector}
                  </span>
                </div>

                <Quote className="w-8 h-8 text-brand-blue/20 mb-3" />

                <p className="text-gray-700 leading-relaxed mb-8 text-base">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-gray-50">
                <ImageFallback 
                  src={t.avatar} 
                  fallbackSrc="/images/avatar-placeholder.svg"
                  alt={t.name} 
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover border border-gray-200" 
                />
                <div>
                  <h4 className="font-bold text-brand-navy">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-navy rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to experience the difference?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
            Join hundreds of satisfied companies who depend on us for premium print production and rapid delivery.
          </p>
          <Button href="/contact" variant="primary" className="px-8 py-3.5">
            Start Your Project
          </Button>
        </div>
      </div>
    </>
  );
}
