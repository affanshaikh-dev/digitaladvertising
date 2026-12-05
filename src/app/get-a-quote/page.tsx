"use client";

import React, { useState } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/client';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

export default function GetAQuotePage() {
  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    serviceRequired: 'Digital Printing - Flex & Vinyl',
    preferredDate: '',
    description: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const detailedMessage = `[Quote Request] Company: ${formData.companyName || 'N/A'} | Service: ${formData.serviceRequired} | Target Date: ${formData.preferredDate || 'Flexible'} | Phone: ${formData.phone || 'N/A'}\n\nProject Scope:\n${formData.description}`;

      const { error } = await supabase
        .from('responses')
        .insert([
          {
            name: formData.fullName,
            email: formData.email,
            message: detailedMessage,
            status: 'new'
          }
        ]);

      if (error) {
        console.warn('Supabase quote submit warning:', error);
      }

      setSubmitted(true);
    } catch (err) {
      console.warn('Quote fallback:', err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-20">
        <div className="bg-white p-10 md:p-14 rounded-3xl border border-brand-border text-center max-w-lg shadow-xl shadow-brand-blue/5">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold text-brand-navy mb-3">Quote Request Received!</h2>
          <p className="text-gray-600 mb-8 text-sm leading-relaxed">
            Our estimating team is reviewing your specifications and will deliver a detailed cost breakdown and substrate options within 1 business day.
          </p>
          <div className="flex justify-center gap-4">
            <Button href="/" variant="primary">Back to Home</Button>
            <Button href="/services" variant="secondary">Browse Services</Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-20 px-4 sm:px-6 lg:px-8 bg-brand-light/30 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <SectionHeader 
          label="ESTIMATES & PRICING"
          title={<>Have a project in mind? <br/> Let's calculate your quote.</>}
          description="Provide details regarding your dimensions, materials, and turnaround targets for a precise pricing estimate."
          centered
        />

        <div className="bg-white rounded-3xl shadow-xl shadow-brand-blue/5 border border-brand-border p-8 md:p-12 mt-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Full Name *</label>
                <input 
                  type="text" 
                  required 
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all" 
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Company / Brand Name</label>
                <input 
                  type="text" 
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all" 
                  placeholder="Acme Corp" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Business Email *</label>
                <input 
                  type="email" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all" 
                  placeholder="john@example.com" 
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all" 
                  placeholder="+1 (555) 000-0000" 
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Service Required</label>
                <select 
                  value={formData.serviceRequired}
                  onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all bg-white"
                >
                  <option value="Digital Printing - Flex & Vinyl">Digital Printing (Flex, Star Flex, Vinyl)</option>
                  <option value="Eco-Solvent & UV Eco Printing">Eco-Solvent & UV Eco Printing</option>
                  <option value="Display Standees & Roll-ups">Display Standees & Roll-up Banners</option>
                  <option value="Shop & Retail Branding">Shop & Retail Space Branding</option>
                  <option value="Event & Exhibition Graphics">Event & Exhibition Graphics</option>
                  <option value="Outdoor Highway Hoarding">Outdoor Highway Hoardings & Banners</option>
                  <option value="Direct-to-Rigid UV Flatbed">Direct-to-Rigid UV Flatbed (Acrylic, Sunboard)</option>
                  <option value="Corporate Offset & Stationery">Corporate Offset & Stationery</option>
                  <option value="Other / Custom Project">Other / Custom Multi-medium Project</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Target Completion Date</label>
                <input 
                  type="date" 
                  value={formData.preferredDate}
                  onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all" 
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">Project Description & Quantity *</label>
              <textarea 
                rows={5} 
                required 
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-brand-border text-sm focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all resize-none" 
                placeholder="Include estimated dimensions (e.g. 10ft x 4ft), total quantity, indoor vs outdoor use, and substrate preference..."
              />
            </div>

            <div className="pt-2">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-brand-navy hover:bg-brand-blue text-white rounded-xl py-4 font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 text-base"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Submitting Quote Request...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Request Custom Quote</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
