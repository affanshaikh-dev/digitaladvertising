import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ImageFallback } from '@/components/ui/ImageFallback';
import { SITE_NAME, SITE_URL } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const title = 'The Future of Large Format Printing in Retail Environments';
  const description =
    'Discover how modern large-format printing, sustainable inks, and architectural graphics transform physical retail spaces.';

  return {
    title,
    description,
    alternates: {
      canonical: `/blog/${id}`,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      type: 'article',
      url: `${SITE_URL}/blog/${id}`,
    },
  };
}

export default async function BlogDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;
  
  const blogImages: Record<string, string> = {
    "1": "/images/Work that speaks/Retail Store Branding.png",
    "2": "/images/Work that speaks/Corporate Printing.png",
    "3": "/images/Work that speaks/Outdoor Campaign.png",
    "4": "/images/Work that speaks/EXHIBITION Event Branding.png",
    "5": "/images/Technology impression/Digital Production Press.png",
    "6": "/images/Digital and brand/Digital Printing/Eco-Solvent Printing.png",
  };
  const headerImage = blogImages[id] || "/images/Work that speaks/Retail Store Branding.png";

  // Placeholder data for dynamic blog post
  const blogTitle = "The Future of Large Format Printing in Retail Environments";
  const date = "October 24, 2026";
  const author = "Michael Torres";

  return (
    <>
      <div className="absolute top-0 left-0 w-full h-[600px] bg-grid [mask-image:linear-gradient(to_bottom,white,transparent)] -z-10"></div>
      <article className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 max-w-[900px] mx-auto">
      
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-brand-blue mb-12 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Blog
      </Link>

      <div className="mb-12">
        <div className="flex items-center gap-4 text-sm font-medium text-gray-500 mb-6">
          <span className="text-brand-blue font-bold">PRINTING</span>
          <span>•</span>
          <span>{date}</span>
          <span>•</span>
          <span>By {author}</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy leading-[1.1] mb-8 tracking-tight">
          {blogTitle}
        </h1>
      </div>

      <div className="relative w-full h-[400px] md:h-[500px] rounded-[32px] overflow-hidden mb-16">
        <ImageFallback 
          src={headerImage}
          alt={blogTitle}
          sizes="(max-width: 900px) 100vw, 900px"
          priority
          className="w-full h-full object-cover"
        />
      </div>

      <div className="prose prose-lg prose-gray max-w-none prose-headings:text-brand-navy prose-a:text-brand-blue">
        <p className="text-xl text-gray-600 leading-relaxed mb-8">
          In an increasingly digital world, physical retail spaces are undergoing a massive transformation. Brands are realizing that to compete with the convenience of e-commerce, their physical locations must offer immersive, highly visual experiences. This is where modern large format printing comes into play.
        </p>

        <h2 className="text-3xl font-bold text-brand-navy mt-12 mb-6">Beyond Traditional Signage</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          Gone are the days when a simple vinyl banner was enough. Today's consumers expect environmental design. We are seeing a huge surge in requests for full wall murals, floor graphics, and window wraps that completely alter the atmosphere of a store.
        </p>
        
        <div className="bg-brand-light p-8 rounded-3xl border-l-4 border-brand-blue my-10">
          <p className="text-lg font-medium text-brand-navy italic m-0">
            "The physical store is no longer just a place to buy things; it's a place to experience the brand. High-quality print is the skin of that experience."
          </p>
        </div>

        <h2 className="text-3xl font-bold text-brand-navy mt-12 mb-6">Sustainable Materials are the New Standard</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          As brands become more conscious of their environmental footprint, the printing industry has had to adapt. We are now utilizing PVC-free materials, eco-solvent inks, and fully recyclable fabrics for large format displays. This means brands can create massive impact without massive waste.
        </p>

        <h2 className="text-3xl font-bold text-brand-navy mt-12 mb-6">Looking Ahead</h2>
        <p className="text-gray-600 leading-relaxed mb-6">
          The integration of printed materials with digital elements (like AR markers embedded in physical signage) is the next frontier. As we continue to push the boundaries of what our printers can do, the line between digital and physical advertising will only continue to blur.
        </p>
      </div>
    </article>
    </>
  );
}
