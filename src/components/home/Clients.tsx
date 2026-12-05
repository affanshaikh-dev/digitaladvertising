"use client";

import React from 'react';
import { motion } from 'framer-motion';

const clients = [
  { name: "ACME Corp", industry: "Corporate" },
  { name: "GlobalTech", industry: "Technology" },
  { name: "Nexus Retail", industry: "Retail" },
  { name: "Vertex Media", industry: "Advertising" },
  { name: "Lumina Studio", industry: "Creative" },
  { name: "Horizon Spaces", industry: "Real Estate" },
  { name: "Vanguard Events", industry: "Exhibitions" },
  { name: "Atlas Hospitality", industry: "Hospitality" },
];

export const Clients = () => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto border-b border-gray-100">
      <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
        <div className="min-w-[220px] text-center lg:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-blue block mb-1">
            Trusted Partners
          </span>
          <h3 className="text-xl font-bold text-brand-navy">
            Chosen by industry leaders & top brands
          </h3>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-6 w-full">
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="h-20 rounded-2xl bg-gray-50/70 hover:bg-white border border-gray-100 hover:border-brand-blue/30 flex flex-col items-center justify-center transition-all duration-300 group shadow-sm hover:shadow-md cursor-pointer px-4"
            >
              <span className="text-lg font-black tracking-tight text-gray-500 group-hover:text-brand-navy transition-colors">
                {client.name}
              </span>
              <span className="text-[10px] uppercase font-semibold text-gray-400 group-hover:text-brand-blue transition-colors">
                {client.industry}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
