"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Image as ImageIcon, Info, Layers } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';

const SERVICE_IMAGES: Record<string, string> = {
  "flex-printing": "/images/Digital and brand/Digital Printing/Flex Printing.png",
  "star-flex-printing": "/images/Digital and brand/Digital Printing/Star Flex Printing.png",
  "vinyl-printing": "/images/Digital and brand/Digital Printing/Vinyl Printing.png",
  "eco-solvent-printing": "/images/Digital and brand/Digital Printing/Eco-Solvent Printing.png",
  "uv-eco-printing": "/images/Digital and brand/Digital Printing/Uv Eco Printing.png",
  "high-resolution-digital-printing": "/images/Digital and brand/Digital Printing/High Resolution Digital Printing.png",
  "standee-printing": "/images/Digital and brand/New folder/Standee Printing.png",
  "roll-up-standees": "/images/Digital and brand/New folder/Roll-Up Standees.png",
  "outdoor-branding": "/images/Digital and brand/New folder/Outdoor Branding.png",
  "shop-branding": "/images/Digital and brand/New folder/Shop Branding.png",
  "event-branding": "/images/Digital and brand/New folder/Event Branding.png",
  "hoarding-banner-printing": "/images/Digital and brand/New folder/Hoarding Banner Printing.png",
  "hoarding-and-banner-printing": "/images/Digital and brand/New folder/Hoarding Banner Printing.png",
};

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const heroImage = SERVICE_IMAGES[slug] || "/images/Digital and brand/Digital Printing/Flex Printing.png";
  
  const formattedTitle = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Info className="w-4 h-4" /> },
    { id: 'benefits', label: 'Benefits', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'applications', label: 'Applications', icon: <Layers className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
  ];

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
      <div className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
      
      {/* Header Section */}
      <div className="mb-16">
        <SectionHeader 
          label="SERVICE DETAILS"
          title={formattedTitle || "Loading..."}
          description={`Comprehensive and premium ${formattedTitle?.toLowerCase() || 'service'} solutions designed specifically to elevate your brand's physical presence and capture audience attention.`}
        />
      </div>

      {/* Hero Image */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full h-[400px] md:h-[500px] rounded-[40px] overflow-hidden mb-16 relative shadow-2xl shadow-black/10"
      >
        <ImageFallback 
          src={heroImage}
          alt={formattedTitle}
          sizes="(max-width: 1380px) 100vw, 1380px"
          priority
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/60 to-transparent"></div>
        <div className="absolute bottom-10 left-10 text-white font-bold text-2xl tracking-wide">
          Premium Quality Standard
        </div>
      </motion.div>

      {/* Tabs Navigation */}
      <div className="flex flex-wrap gap-2 mb-12 border-b border-gray-100 pb-6">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
              activeTab === tab.id 
                ? 'bg-brand-navy text-white shadow-lg' 
                : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
            }`}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="min-h-[400px]">
        <AnimatePresence mode="wait">
          
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start"
            >
              <div className="prose prose-lg text-gray-600">
                <h3 className="text-3xl font-bold text-brand-navy mb-6">What is {formattedTitle}?</h3>
                <p className="leading-relaxed mb-6">
                  Our {formattedTitle?.toLowerCase()} service is tailored to deliver maximum impact. Using state-of-the-art technology and premium-grade materials, we ensure that every print is vibrant, precise, and durable.
                </p>
                <p className="leading-relaxed mb-8">
                  Whether you need a massive outdoor hoarding or detailed indoor retail graphics, our production facility is equipped to handle complex requirements with incredibly fast turnaround times.
                </p>
                
                <a href="/contact" className="inline-flex items-center gap-2 bg-brand-navy text-white px-8 py-4 rounded-full font-bold hover:bg-brand-blue transition-colors mt-4">
                  Request a specific quote <ArrowRight className="w-5 h-5" />
                </a>
              </div>
              <div className="bg-brand-light/50 p-10 rounded-[32px] border border-brand-blue/10">
                <h4 className="text-xl font-bold text-brand-navy mb-6">Key Specifications</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">High Resolution Output (up to 1200dpi)</span></li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">Weather & UV Resistant Inks</span></li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">Eco-friendly material options</span></li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">Custom sizing and finishing</span></li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'benefits' && (
            <motion.div
              key="benefits"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                { title: "Brand Consistency", desc: "Exact Pantone color matching ensures your brand identity is perfectly replicated across all physical mediums." },
                { title: "Longevity", desc: "Industrial-grade finishing guarantees your advertising materials withstand harsh weather and daily wear." },
                { title: "Cost-Effective", desc: "Our bulk production capabilities allow us to offer highly competitive rates for large scale deployments." }
              ].map((benefit, i) => (
                <div key={i} className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-brand-light text-brand-blue rounded-full flex items-center justify-center font-bold text-xl mb-6">{i+1}</div>
                  <h4 className="text-xl font-bold text-brand-navy mb-4">{benefit.title}</h4>
                  <p className="text-gray-500 leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'applications' && (
            <motion.div
              key="applications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-brand-navy text-white p-12 md:p-16 rounded-[40px]"
            >
              <h3 className="text-3xl font-medium mb-12 text-center">Where is this used?</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="font-bold text-lg mb-2">Retail Spaces</div>
                  <div className="text-sm text-gray-400">In-store graphics & POS</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="font-bold text-lg mb-2">Corporate Events</div>
                  <div className="text-sm text-gray-400">Backdrops & Signage</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="font-bold text-lg mb-2">Outdoor Ads</div>
                  <div className="text-sm text-gray-400">Billboards & Hoardings</div>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="font-bold text-lg mb-2">Vehicles</div>
                  <div className="text-sm text-gray-400">Fleet wrapping</div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div
              key="gallery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-6"
            >
              <div className="relative h-[250px] rounded-3xl overflow-hidden bg-gray-100">
                <ImageFallback src="/images/Work that speaks/Retail Store Branding.png" alt="Retail store branding sample" sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="relative h-[250px] rounded-3xl overflow-hidden bg-gray-100">
                <ImageFallback src="/images/Work that speaks/Outdoor Campaign.png" alt="Outdoor campaign sample" sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="relative h-[250px] rounded-3xl overflow-hidden bg-gray-100">
                <ImageFallback src="/images/Work that speaks/EXHIBITION Event Branding.png" alt="Exhibition branding sample" sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
    </>
  );
}
