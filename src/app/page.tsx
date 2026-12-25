import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Clients } from "@/components/home/Clients";
import { About } from "@/components/home/About";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { Machines } from "@/components/home/Machines";
import { Industries } from "@/components/home/Industries";
import { Testimonials } from "@/components/home/Testimonials";
import { GetAQuote } from "@/components/home/GetAQuote";

export const metadata: Metadata = {
  title: "Global Advertising | Digital Printing, Signage & Physical Branding",
  description:
    "Global Advertising designs, prints, and fabricates high-impact physical advertising products—large format flex & vinyl printing, outdoor hoardings, shop branding, and exhibition displays.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Clients />
      <About />
      <FeaturedProjects />
      <WhyChooseUs />
      <ServicesOverview />
      <Machines />
      <Industries />
      <Testimonials />
      <GetAQuote />
    </>
  );
}
