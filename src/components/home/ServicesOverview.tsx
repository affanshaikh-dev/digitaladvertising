"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { Printer, PanelTop, CheckCircle2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ImageFallback } from '../ui/ImageFallback';

export const ServicesOverview = () => {
  const mainCategories = [
    {
      id: 1,
      title: "Digital Printing",
      description: "High-precision printing solutions using state-of-the-art technology for both indoor and outdoor applications.",
      icon: <Printer className="w-8 h-8 text-brand-navy" />,
      image: "/images/Digital and brand/Digital Printing/Flex Printing.png",
      link: "/services",
      items: [
        "Flex Printing",
        "Star Flex Printing",
        "Vinyl Printing",
        "Eco-Solvent Printing",
        "UV Eco Printing",
        "High-Resolution Digital Printing"
      ]
    },
    {
      id: 2,
      title: "Display & Branding",
      description: "Transform spaces and capture attention with our comprehensive physical branding and structural display solutions.",
      icon: <PanelTop className="w-8 h-8 text-brand-navy" />,
      image: "/images/Digital and brand/New folder/Shop Branding.png",
      link: "/services",
      items: [
        "Standee Printing",
        "Roll-Up Standees",
        "Outdoor Branding",
        "Shop Branding",
        "Event Branding",
        "Hoarding & Banner Printing"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-16 md:mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-medium text-brand-navy max-w-2xl mx-auto leading-tight"
          >
            We provide our customer the finest printing services available
          </motion.h2>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          {mainCategories.map((category) => (
            <motion.div 
              key={category.id} 
              variants={itemVariants}
              className="bg-gray-50/80 hover:bg-white border border-gray-100 hover:border-gray-200 rounded-[32px] transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 group flex flex-col h-full relative overflow-hidden"
            >
              {/* Subtle background decoration */}
              <div className="absolute -right-20 -top-20 w-64 h-64 bg-brand-light rounded-full opacity-50 group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>

              <div className="relative z-10 flex flex-col h-full">
                <div className="relative h-56 w-full overflow-hidden bg-gray-100">
                  <ImageFallback
                    src={category.image}
                    alt={category.title}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute bottom-4 left-6 w-12 h-12 rounded-xl bg-white/95 backdrop-blur-sm border border-gray-100 flex items-center justify-center shadow-sm">
                    {category.icon}
                  </div>
                </div>

                <div className="p-8 md:p-10 flex flex-col flex-grow">
                <h3 className="text-3xl font-bold text-brand-navy mb-4">
                  {category.title}
                </h3>
                
                <p className="text-gray-500 text-lg leading-relaxed mb-10 max-w-md">
                  {category.description}
                </p>

                <div className="space-y-4 mb-12 flex-grow">
                  {category.items.map((item, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0">
                         <CheckCircle2 className="w-3.5 h-3.5 text-brand-blue" />
                      </div>
                      <span className="text-brand-navy font-semibold text-sm">{item}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  href={category.link}
                  className="inline-flex items-center gap-2 font-bold text-brand-blue hover:text-brand-navy transition-colors mt-auto"
                >
                  Explore all {category.title} solutions <ArrowRight className="w-4 h-4" />
                </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
