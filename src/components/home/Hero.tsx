"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const Hero = () => {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-4 pb-16">
      <div className="max-w-[1380px] mx-auto bg-brand-black rounded-[40px] overflow-hidden p-8 md:p-12 lg:p-20 relative shadow-2xl shadow-black/20">
        
        {/* Full-bleed Hero Background Image */}
        <div className="absolute inset-0 z-0 pointer-events-none">
          <ImageFallback
            src="/images/home-bg.webp"
            alt="Advertising and printing showcase"
            className="w-full h-full object-cover"
            sizes="(max-width: 1380px) 100vw, 1380px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black/95 via-brand-black/80 to-brand-black/35" />
        </div>

        <div className="relative z-10 max-w-2xl">
          
          {/* Left Side */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-brand-blue border border-white/10 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" /> Next-Gen Advertising & Print
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-[76px] font-medium leading-[1.1] tracking-tight text-white">
              Make your brand <br/>
              <span className="relative inline-block">
                <span className="relative z-10 text-brand-blue font-serif italic pr-4">impossible</span>
                <svg className="absolute w-full h-4 -bottom-1 left-0 text-brand-blue opacity-50 z-0" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 C30,20 70,0 100,10" stroke="currentColor" strokeWidth="4" fill="none" />
                </svg>
              </span>
              to ignore
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
              We design, print, and fabricate high-impact physical advertising products that transform spaces and elevate enterprise brands.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Link 
                href="/get-a-quote"
                className="bg-brand-blue text-white font-bold rounded-full px-8 py-4 inline-flex items-center justify-center gap-2 hover:bg-white hover:text-brand-navy transition-all shadow-lg shadow-brand-blue/30"
              >
                <span>Get Instant Quote</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link 
                href="/services"
                className="bg-white/10 hover:bg-white/20 text-white font-bold rounded-full px-8 py-4 inline-flex items-center justify-center border border-white/15 transition-all"
              >
                Explore Services
              </Link>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-2">
              <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-brand-blue flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                High Precision Printing
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-300 font-medium">
                <div className="w-5 h-5 rounded-full bg-brand-blue flex items-center justify-center">
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                Fast Turnaround Execution
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
