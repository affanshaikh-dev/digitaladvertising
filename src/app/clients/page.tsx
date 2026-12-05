import React from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';

export const metadata = {
  title: "Our Clients | Global Advertising",
  description: "Explore the leading companies, organizations, and brands that trust Global Advertising for their printing and branding needs.",
};

const clientRoster = [
  { name: "ACME Corp", sector: "Corporate & Enterprise", projects: "Nationwide Office Branding" },
  { name: "GlobalTech", sector: "Technology & Software", projects: "Conference Stage & Signage" },
  { name: "NEXUS Retail", sector: "Retail & Consumer Goods", projects: "In-Store POS & Display" },
  { name: "VERTEX Media", sector: "Media & Entertainment", projects: "Large Format Billboards" },
  { name: "LUMINA Studio", sector: "Creative & Design", projects: "Custom Architectural Prints" },
  { name: "GLOBEX Logistics", sector: "Transportation", projects: "Fleet Vehicle Wrapping" },
  { name: "AERIS Real Estate", sector: "Property & Construction", projects: "Site Hoardings & Banners" },
  { name: "HORIZON Healthcare", sector: "Medical & Health", projects: "Wayfinding & Signage" },
  { name: "ZENITH Financial", sector: "Finance & Banking", projects: "Executive Stationery & Collateral" },
  { name: "ECLIPSE Hospitality", sector: "Restaurants & Hotels", projects: "Backlit Displays & Menus" },
  { name: "PIONEER Automotive", sector: "Automotive", projects: "Showroom Wall Graphics" },
  { name: "STARLIGHT Venues", sector: "Event Spaces", projects: "Roll-Up Standees & Backdrops" },
];

export default function ClientsPage() {
  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[500px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10" />
      <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
        <div className="text-center mb-16">
          <SectionHeader 
            label="OUR PARTNERS"
            title="The brands that trust us to make an impression."
            description="We take pride in building long-lasting partnerships with innovators, enterprises, and local businesses across industries."
            centered
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-20">
          {clientRoster.map((client) => (
            <div 
              key={client.name} 
              className="bg-white rounded-3xl border border-gray-100 p-8 hover:shadow-xl hover:border-brand-blue/30 transition-all duration-300 group flex flex-col justify-between"
            >
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-brand-blue mb-2 block">
                  {client.sector}
                </span>
                <h3 className="text-2xl font-black text-brand-navy mb-4 group-hover:text-brand-blue transition-colors">
                  {client.name}
                </h3>
              </div>
              <div className="pt-4 border-t border-gray-100">
                <span className="text-xs text-gray-400 font-medium block mb-1">Delivered Scope</span>
                <span className="text-sm font-semibold text-gray-700">{client.projects}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-brand-navy rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to see your brand on this list?</h2>
          <p className="text-gray-400 max-w-xl mx-auto mb-8 text-lg">
            Let's discuss how our digital printing and large format display solutions can amplify your reach.
          </p>
          <Button href="/contact" variant="primary" className="px-8 py-3.5">
            Partner With Us
          </Button>
        </div>
      </div>
    </>
  );
}
