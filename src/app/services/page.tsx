import type { Metadata } from 'next';
import Link from 'next/link';
import { SectionHeader } from '@/components/ui/SectionHeader';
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
    { title: "Flex Printing", icon: <Printer className="w-6 h-6 text-brand-blue" />, desc: "Durable and flexible PVC printing for outdoor and indoor displays." },
    { title: "Star Flex Printing", icon: <Star className="w-6 h-6 text-brand-blue" />, desc: "Premium grade flex with a glossy finish for high-end vibrant banners." },
    { title: "Vinyl Printing", icon: <Layers className="w-6 h-6 text-brand-blue" />, desc: "Adhesive graphics perfect for walls, windows, and vehicle wrapping." },
    { title: "Eco-Solvent Printing", icon: <Sparkles className="w-6 h-6 text-brand-blue" />, desc: "Environmentally friendly inks producing high-resolution, long-lasting prints." },
    { title: "UV Eco Printing", icon: <Crop className="w-6 h-6 text-brand-blue" />, desc: "Ultra-fast drying UV inks providing supreme durability against fading." },
    { title: "High-Resolution Digital Printing", icon: <Maximize className="w-6 h-6 text-brand-blue" />, desc: "Razor-sharp imagery for close-viewing materials like posters and menus." },
  ];

  const displayServices = [
    { title: "Standee Printing", icon: <PanelTop className="w-6 h-6 text-brand-blue" />, desc: "Portable and impactful freestanding displays for stores and events." },
    { title: "Roll-Up Standees", icon: <CalendarDays className="w-6 h-6 text-brand-blue" />, desc: "Quick-deploy retractable banners perfect for exhibitions." },
    { title: "Outdoor Branding", icon: <MapPin className="w-6 h-6 text-brand-blue" />, desc: "Massive, weather-proof solutions designed to capture attention from afar." },
    { title: "Shop Branding", icon: <Building2 className="w-6 h-6 text-brand-blue" />, desc: "Complete physical space transformation including facias and in-store graphics." },
    { title: "Event Branding", icon: <Flag className="w-6 h-6 text-brand-blue" />, desc: "Cohesive visual experiences for trade shows, corporate events, and stages." },
    { title: "Hoarding & Banner Printing", icon: <Megaphone className="w-6 h-6 text-brand-blue" />, desc: "Large scale structural advertising designed for highway and construction sites." },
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
              className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm hover:shadow-xl hover:border-brand-blue/20 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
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
              className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm hover:shadow-xl hover:border-brand-blue/20 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-brand-light flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3 group-hover:text-brand-blue transition-colors">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
    </>
  );
}
