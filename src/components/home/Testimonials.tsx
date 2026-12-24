"use client";

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const Testimonials = () => {
  const allTestimonials = [
    {
      id: 1,
      quote: "As a small business owner, I was initially overwhelmed by the idea of managing our online presence. Partnering with Global Advertising was a game-changer for us. They developed a tailored strategy that not only increased our brand visibility but also significantly boosted our physical foot traffic.",
      name: "Sarah Jenkins",
      role: "CEO of Nexus Retail",
      avatar: "/images/avatar-placeholder.svg"
    },
    {
      id: 2,
      quote: "I appreciate most is their dedication to our success. They are always available to answer questions and truly feel like we have a true partner. We couldn't be happier with the results. I highly recommend them to any business looking to grow.",
      name: "David Chen",
      role: "Founder of Horizon",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150"
    },
    {
      id: 3,
      quote: "Their large format printing is unmatched. The colors on our highway hoardings were incredibly vibrant and have withstood the weather perfectly. A truly professional team from start to finish.",
      name: "Michael Torres",
      role: "Director at TechSummit",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
    },
    {
      id: 4,
      quote: "We needed complete exhibition branding within 48 hours. Global Advertising delivered everything on time without compromising on the premium finish we needed. Absolutely brilliant service.",
      name: "Emma Wilson",
      role: "Marketing Head",
      avatar: "/images/avatar-placeholder.svg"
    }
  ];

  const [page, setPage] = useState(0);
  const itemsPerPage = 2;
  const totalPages = Math.ceil(allTestimonials.length / itemsPerPage);

  const next = () => setPage((p) => (p === totalPages - 1 ? 0 : p + 1));
  const prev = () => setPage((p) => (p === 0 ? totalPages - 1 : p - 1));

  const currentTestimonials = allTestimonials.slice(page * itemsPerPage, (page + 1) * itemsPerPage);

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-[56px] font-bold text-brand-navy leading-tight">
            What client says
          </h2>
          <div className="flex gap-3">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-brand-black hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-xl bg-brand-black text-white flex items-center justify-center hover:bg-brand-blue transition-colors"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden min-h-[300px]">
          <AnimatePresence mode="wait">
            <motion.div 
              key={page}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20"
            >
              {currentTestimonials.map((t) => (
                <div key={t.id} className="flex flex-col h-full">
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10 flex-grow">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <ImageFallback src={t.avatar} fallbackSrc="/images/avatar-placeholder.svg" alt={t.name} width={56} height={56} className="w-14 h-14 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-brand-navy">{t.name}</h4>
                      <p className="text-sm text-gray-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
