import type { Metadata } from 'next';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ImageFallback } from '@/components/ui/ImageFallback';

export const metadata: Metadata = {
  title: 'Advertising & Printing Blog',
  description:
    'Insights, guides, and industry best practices on large format printing, outdoor billboard design, color profiles, and sustainable branding.',
  alternates: {
    canonical: '/blog',
  },
};

export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: "The Future of Large Format Printing in Retail",
      category: "Printing",
      description: "How new technologies are allowing brands to create more immersive in-store experiences using sustainable materials.",
      date: "Oct 24, 2026",
      image: "https://images.unsplash.com/photo-1600861194942-f883de0dfe96?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 2,
      title: "Why Physical Branding Still Matters",
      category: "Branding",
      description: "In an increasingly digital world, physical touchpoints like premium business cards and corporate stationery stand out more than ever.",
      date: "Oct 18, 2026",
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 3,
      title: "Designing for Outdoor Advertising",
      category: "Advertising",
      description: "Best practices for creating billboard and hoarding designs that communicate your message in 3 seconds or less.",
      date: "Oct 12, 2026",
      image: "/images/hero-showcase.jpg"
    },
    {
      id: 4,
      title: "Event Branding Checklist",
      category: "Design",
      description: "Everything you need to print before your next major corporate exhibition or trade show.",
      date: "Oct 05, 2026",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 5,
      title: "Understanding Color Profiles for Print",
      category: "Printing",
      description: "The difference between RGB, CMYK, and Pantone colors and why it matters for your corporate identity.",
      date: "Sep 28, 2026",
      image: "https://images.unsplash.com/photo-1612444530582-fc66184b1635?auto=format&fit=crop&q=80&w=800"
    },
    {
      id: 6,
      title: "Eco-Friendly Printing Solutions",
      category: "Business",
      description: "How to reduce your brand's carbon footprint by choosing the right materials and inks for your campaigns.",
      date: "Sep 20, 2026",
      image: "https://images.unsplash.com/photo-1598522325052-16e6d1fdd28c?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-[1380px] mx-auto">
        <SectionHeader 
        label="OUR BLOG"
        title={<>Ideas, insights & <br/> advertising tips.</>}
      />

      <div className="flex flex-wrap gap-4 mb-16">
        {["All", "Printing", "Branding", "Advertising", "Design", "Business", "Outdoor Advertising"].map((cat, i) => (
          <button 
            key={i} 
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${i === 0 ? 'bg-brand-navy text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <Link href={`/blog/${blog.id}`} key={blog.id} className="group bg-white rounded-3xl overflow-hidden border border-brand-border hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="h-[240px] w-full overflow-hidden relative">
              <ImageFallback 
                src={blog.image} 
                alt={blog.title} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-xs font-bold text-brand-blue uppercase tracking-wider">
                {blog.category}
              </div>
            </div>
            <div className="p-8 flex-grow flex flex-col">
              <span className="text-gray-400 text-sm font-medium mb-3">{blog.date}</span>
              <h3 className="text-2xl font-bold text-brand-navy mb-4 group-hover:text-brand-blue transition-colors">
                {blog.title}
              </h3>
              <p className="text-gray-600 mb-8 flex-grow">
                {blog.description}
              </p>
              <div className="flex items-center text-brand-blue font-bold gap-2 mt-auto">
                Read Article <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
              </div>
            </div>
          </Link>
        ))}
      </div>
      </div>
    </div>
  );
}
