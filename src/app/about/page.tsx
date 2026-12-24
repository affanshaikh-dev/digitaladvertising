import React from 'react';
import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { createClient } from '@/lib/supabase/server';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Global Advertising—our mission, production machinery, and end-to-end approach to commercial printing, signage, and physical brand execution.',
  alternates: {
    canonical: '/about',
  },
};

export default async function AboutPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('about_us')
    .select('*')
    .eq('id', 1)
    .single();

  // Fallback defaults if the database fetch fails or is empty
  const content = {
    header_label: data?.header_label || 'OUR STORY',
    header_title: data?.header_title || 'Printing ideas \n into reality.', // We will handle \n as <br/>
    header_description: data?.header_description || 'Global Advertising provides complete printing and advertising solutions for businesses, organizations, events and brands. From high-quality digital printing to large outdoor campaigns, we combine technology, precision and creative execution to deliver work that gets noticed.',
    main_image_url: data?.main_image_url || '/images/hero-showcase.jpg',
    mission_title: data?.mission_title || 'Our Mission',
    mission_p1: data?.mission_p1 || 'We exist to help brands make a powerful physical impression. In an increasingly digital world, we believe that high-quality, tangible advertising materials still hold unmatched power to capture attention and communicate value.',
    mission_p2: data?.mission_p2 || 'Our goal is to provide end-to-end solutions—from the first conceptual design to final installation—ensuring our clients never have to compromise on quality or speed.',
    approach_title: data?.approach_title || 'Our Approach',
    approach_step1_title: data?.approach_step1_title || 'Consultation',
    approach_step1_desc: data?.approach_step1_desc || 'We understand your brand requirements, audience, and campaign goals before suggesting materials.',
    approach_step2_title: data?.approach_step2_title || 'Production',
    approach_step2_desc: data?.approach_step2_desc || 'Using state-of-the-art machinery, we print with exact color matching and precision.',
    approach_step3_title: data?.approach_step3_title || 'Execution',
    approach_step3_desc: data?.approach_step3_desc || 'We handle finishing, mounting, and installation to ensure your project is ready for the world.',
  }

  return (
    <div className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader 
          label={content.header_label}
          title={
            <span>
              {content.header_title.split('\n').map((line: string, i: number) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {line}
                </React.Fragment>
              ))}
            </span>
          }
          description={content.header_description}
        />

        <div className="relative w-full h-[400px] md:h-[600px] rounded-3xl overflow-hidden mb-24">
          <ImageFallback 
            src={content.main_image_url}
            alt="Global Advertising Studio" 
            sizes="100vw"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 mb-24">
          <div>
            <h3 className="text-3xl font-bold text-brand-navy mb-6">{content.mission_title}</h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              {content.mission_p1}
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              {content.mission_p2}
            </p>
          </div>
          <div>
            <h3 className="text-3xl font-bold text-brand-navy mb-6">{content.approach_title}</h3>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0 font-bold text-brand-blue text-lg">01</div>
                <div>
                  <h4 className="font-bold text-brand-navy text-xl mb-2">{content.approach_step1_title}</h4>
                  <p className="text-gray-600">{content.approach_step1_desc}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0 font-bold text-brand-blue text-lg">02</div>
                <div>
                  <h4 className="font-bold text-brand-navy text-xl mb-2">{content.approach_step2_title}</h4>
                  <p className="text-gray-600">{content.approach_step2_desc}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-brand-light flex items-center justify-center flex-shrink-0 font-bold text-brand-blue text-lg">03</div>
                <div>
                  <h4 className="font-bold text-brand-navy text-xl mb-2">{content.approach_step3_title}</h4>
                  <p className="text-gray-600">{content.approach_step3_desc}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-brand-navy rounded-3xl p-12 md:p-20 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Ready to start your next campaign?</h2>
          <Button href="/contact" className="px-10 py-4 text-lg">Talk to our experts</Button>
        </div>
      </div>
    </div>
  );
}

