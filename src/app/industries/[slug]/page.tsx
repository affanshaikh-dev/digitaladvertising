"use client";

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Image as ImageIcon, Info, Target } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';

const INDUSTRY_IMAGES: Record<string, string> = {
  "real-estate": "/images/Industries We Serve/Real Estate.png",
  "retail": "/images/Industries We Serve/Retail & Showrooms.png",
  "events": "/images/Industries We Serve/Events & Exhibitions.png",
  "events-exhibitions": "/images/Industries We Serve/Events & Exhibitions.png",
  "corporate": "/images/Industries We Serve/Corporate.png",
  "restaurants": "/images/Industries We Serve/Restaurants & Hospitality.png",
  "hospitality": "/images/Industries We Serve/Restaurants & Hospitality.png",
  "education": "/images/Industries We Serve/Education.png",
  "healthcare": "/images/Industries We Serve/Healthcare.png",
};

export default function IndustryDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const heroImage = INDUSTRY_IMAGES[slug] || "/images/Industries We Serve/Corporate.png";
  
  const formattedTitle = slug.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');

  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: <Info className="w-4 h-4" /> },
    { id: 'solutions', label: 'Our Solutions', icon: <CheckCircle2 className="w-4 h-4" /> },
    { id: 'audience', label: 'Target Audience', icon: <Target className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
  ];

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
      <div className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[1380px] mx-auto min-h-screen">
      
      {/* Header Section */}
      <div className="mb-16">
        <SectionHeader 
          label="INDUSTRY EXPERTISE"
          title={`Solutions for ${formattedTitle || "Loading..."}`}
          description={`Discover how our customized printing and branding solutions can completely transform the physical presence of your ${formattedTitle?.toLowerCase() || 'industry'} business.`}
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
          Tailored Industry Expertise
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
                <h3 className="text-3xl font-bold text-brand-navy mb-6">Why specialized printing matters for {formattedTitle}?</h3>
                <p className="leading-relaxed mb-6">
                  Every industry has unique requirements when it comes to physical branding. In the {formattedTitle?.toLowerCase()} sector, materials need to meet specific durability, compliance, and aesthetic standards. 
                </p>
                <p className="leading-relaxed mb-8">
                  We have spent years partnering with businesses in your sector, which means we understand exactly what works. From the initial design phase to material selection and final installation, we act as your dedicated branding partner.
                </p>
              </div>
              <div className="bg-brand-light/50 p-10 rounded-[32px] border border-brand-blue/10">
                <h4 className="text-xl font-bold text-brand-navy mb-6">Industry Requirements</h4>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">Compliance with sector standards</span></li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">High durability materials</span></li>
                  <li className="flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-brand-blue" /> <span className="text-gray-700 font-medium">Consistent brand colors across mediums</span></li>
                </ul>
              </div>
            </motion.div>
          )}

          {activeTab === 'solutions' && (
            <motion.div
              key="solutions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {[
                { title: "Indoor Graphics", desc: "Wall murals, glass films, and directional signage designed specifically for your interior spaces." },
                { title: "Outdoor Branding", desc: "Weatherproof hoardings and exterior signage that capture attention before the customer even enters." },
                { title: "Marketing Collateral", desc: "Premium brochures, business cards, and promotional giveaways that leave a lasting impression." }
              ].map((benefit, i) => (
                <div key={i} className="bg-white border border-gray-100 p-8 rounded-[32px] shadow-sm hover:shadow-xl transition-shadow">
                  <div className="w-12 h-12 bg-brand-light text-brand-blue rounded-full flex items-center justify-center font-bold text-xl mb-6">{i+1}</div>
                  <h4 className="text-xl font-bold text-brand-navy mb-4">{benefit.title}</h4>
                  <p className="text-gray-500 leading-relaxed">{benefit.desc}</p>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'audience' && (
            <motion.div
              key="audience"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="bg-brand-navy text-white p-12 md:p-16 rounded-[40px]"
            >
              <h3 className="text-3xl font-medium mb-12 text-center">Reaching Your Audience</h3>
              <p className="text-center text-gray-400 max-w-3xl mx-auto text-lg leading-relaxed mb-12">
                We analyze foot traffic, lighting conditions, and viewer distance to recommend the exact printing technology and material that will resonate most with your customers in this sector.
              </p>
              <div className="flex justify-center gap-4">
                 <button className="bg-brand-blue text-white rounded-full px-8 py-4 font-bold hover:bg-white hover:text-brand-navy transition-colors">
                   Consult our experts
                 </button>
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
                <ImageFallback src="/images/Work that speaks/Retail Store Branding.png" alt="Retail branding sample" sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="relative h-[250px] rounded-3xl overflow-hidden bg-gray-100">
                <ImageFallback src="/images/Work that speaks/EXHIBITION Event Branding.png" alt="Event branding sample" sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="relative h-[250px] rounded-3xl overflow-hidden bg-gray-100">
                <ImageFallback src="/images/Work that speaks/Corporate Printing.png" alt="Corporate printing sample" sizes="(max-width: 768px) 50vw, 33vw" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>
    </div>
    </>
  );
}
