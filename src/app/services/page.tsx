import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ImageFallback } from '@/components/ui/ImageFallback';
import { Layers, Printer, Crop, Maximize, MapPin, Star, Sparkles, Building2, PanelTop, Megaphone, Flag, CalendarDays } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Printing & Advertising Services',
  description:
    'Explore our full range of digital printing, flex and vinyl banners, outdoor hoardings, shop branding, exhibition displays, and commercial offset printing services.',
  alternates: {
    canonical: '/services',
  },
};

export default function ServicesPage() {
  const createSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

  const digitalServices = [
    { title: "Flex Printing", image: "/images/Digital and brand/Digital Printing/Flex Printing.png", icon: <Printer className="w-5 h-5 text-brand-blue" />, desc: "Durable and flexible PVC printing for outdoor and indoor displays." },
    { title: "Star Flex Printing", image: "/images/Digital and brand/Digital Printing/Star Flex Printing.png", icon: <Star className="w-5 h-5 text-brand-blue" />, desc: "Premium grade flex with a glossy finish for high-end vibrant banners." },
    { title: "Vinyl Printing", image: "/images/Digital and brand/Digital Printing/Vinyl Printing.png", icon: <Layers className="w-5 h-5 text-brand-blue" />, desc: "Adhesive graphics perfect for walls, windows, and vehicle wrapping." },
    { title: "Eco-Solvent Printing", image: "/images/Digital and brand/Digital Printing/Eco-Solvent Printing.png", icon: <Sparkles className="w-5 h-5 text-brand-blue" />, desc: "Environmentally friendly inks producing high-resolution, long-lasting prints." },
    { title: "UV Eco Printing", image: "/images/Digital and brand/Digital Printing/Uv Eco Printing.png", icon: <Crop className="w-5 h-5 text-brand-blue" />, desc: "Ultra-fast drying UV inks providing supreme durability against fading." },
    { title: "High-Resolution Digital Printing", image: "/images/Digital and brand/Digital Printing/High Resolution Digital Printing.png", icon: <Maximize className="w-5 h-5 text-brand-blue" />, desc: "Razor-sharp imagery for close-viewing materials like posters and menus." },
  ];

  const displayServices = [
    { title: "Standee Printing", image: "/images/Digital and brand/New folder/Standee Printing.png", icon: <PanelTop className="w-5 h-5 text-brand-blue" />, desc: "Portable and impactful freestanding displays for stores and events." },
    { title: "Roll-Up Standees", image: "/images/Digital and brand/New folder/Roll-Up Standees.png", icon: <CalendarDays className="w-5 h-5 text-brand-blue" />, desc: "Quick-deploy retractable banners perfect for exhibitions." },
    { title: "Outdoor Branding", image: "/images/Digital and brand/New folder/Outdoor Branding.png", icon: <MapPin className="w-5 h-5 text-brand-blue" />, desc: "Massive, weather-proof solutions designed to capture attention from afar." },
    { title: "Shop Branding", image: "/images/Digital and brand/New folder/Shop Branding.png", icon: <Building2 className="w-5 h-5 text-brand-blue" />, desc: "Complete physical space transformation including facias and in-store graphics." },
    { title: "Event Branding", image: "/images/Digital and brand/New folder/Event Branding.png", icon: <Flag className="w-5 h-5 text-brand-blue" />, desc: "Cohesive visual experiences for trade shows, corporate events, and stages." },
    { title: "Hoarding & Banner Printing", image: "/images/Digital and brand/New folder/Hoarding Banner Printing.png", icon: <Megaphone className="w-5 h-5 text-brand-blue" />, desc: "Large scale structural advertising designed for highway and construction sites." },
  ];

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
      <div className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
      
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-medium text-brand-navy mb-6 tracking-tight">Our Services</h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          We provide end-to-end printing and branding solutions, equipped with the latest technology to bring your vision to life.
        </p>
      </div>

      <div className="mb-24">
        <SectionHeader 
          title="Digital Printing"
          description="High-precision printing solutions using state-of-the-art technology for both indoor and outdoor applications."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {digitalServices.map((service) => (
            <Link 
              href={`/services/${createSlug(service.title)}`} 
              key={service.title}
              className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-blue/20 transition-all group flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <ImageFallback
                  src={service.image}
                  alt={service.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-sm">
                  {service.icon}
                </div>
              </div>
              <div className="p-7 flex-1">
                <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mb-24">
        <SectionHeader 
          title="Display & Branding"
          description="Transform spaces and capture attention with our comprehensive physical branding and display solutions."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {displayServices.map((service) => (
            <Link 
              href={`/services/${createSlug(service.title)}`} 
              key={service.title}
              className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-blue/20 transition-all group flex flex-col"
            >
              <div className="relative h-48 w-full overflow-hidden bg-gray-100">
                <ImageFallback
                  src={service.image}
                  alt={service.title}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-white/95 backdrop-blur-sm flex items-center justify-center shadow-sm">
                  {service.icon}
                </div>
              </div>
              <div className="p-7 flex-1">
                <h3 className="text-xl font-bold text-brand-navy mb-2 group-hover:text-brand-blue transition-colors">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
