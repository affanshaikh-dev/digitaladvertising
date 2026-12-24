"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const GetAQuote = () => {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-brand-blue rounded-[40px] overflow-hidden relative flex flex-col md:flex-row items-center justify-between p-12 md:p-20 shadow-2xl shadow-brand-blue/20"
        >
          {/* Background Image & Gradient Overlay */}
          <div className="absolute inset-0 z-0 pointer-events-none">
            <ImageFallback
              src="/images/hero-showcase.jpg"
              alt="Commercial signage and large-format printing background"
              sizes="(max-width: 1380px) 100vw, 1380px"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-blue/95 via-brand-blue/85 to-brand-navy/80" />
          </div>

          <div className="relative z-10 max-w-2xl mb-10 md:mb-0">
            <span className="text-white/80 font-bold uppercase tracking-wider text-sm mb-3 block">
              Let&apos;s Work Together
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-[60px] font-medium text-white leading-tight mb-8 tracking-tight">
              Ready to make your brand impossible to ignore?
            </h2>
            <div className="flex flex-wrap items-center gap-4">
              <Link 
                href="/get-a-quote"
                className="inline-flex items-center gap-3 bg-white text-brand-navy rounded-full px-8 py-4 font-bold hover:scale-105 transition-transform shadow-lg shadow-black/10"
              >
                Request a Quote <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                href="/contact"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-7 py-4 font-bold transition-colors backdrop-blur-sm"
              >
                Contact Us
              </Link>
            </div>
          </div>

          <div className="relative z-10 hidden md:flex items-end justify-end self-end">
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="bg-white rounded-2xl p-4 px-5 shadow-xl border border-gray-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">✓</div>
              <div>
                <div className="text-sm font-bold text-brand-navy">Available Now</div>
                <div className="text-xs text-gray-500">Replies in 1hr</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
