import AboutSection from "@/components/AboutSection";
import ContactUs from "@/components/ContactUsSection";
import Footer from "@/components/Footer";
import FurnitureCategory from "@/components/FurnitureCategory";
import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import Portfolio from "@/components/Portfolio";
import ServicesSection from "@/components/ServicesSection";
import WhySectionUnisonic from "@/components/WhySectionUnisonic";
import StructuredData from "@/components/StructuredData";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Premium Custom Furniture Design in Sri Lanka",
  description:
    "Transform your space with Unisonic's bespoke furniture solutions. Expert craftsmanship in office, home, and custom furniture design since 1995. Based in Sri Lanka, serving worldwide.",
  path: "/",
  keywords: [
    ...furnitureKeywords.general,
    ...furnitureKeywords.home,
    ...furnitureKeywords.office,
    "furniture manufacturer Sri Lanka",
    "interior design",
    "sustainable furniture",
    "eco-friendly furniture",
    "aluminum furniture",
  ],
});

// const featuredProducts = [
//   { id: 1, name: "Sofa", image: "/images/sofa.jpg", link: "/products/sofa" },
//   {
//     id: 2,
//     name: "Dining Table",
//     image: "/images/dining-table.jpg",
//     link: "/products/dining-table",
//   },
//   { id: 3, name: "Bed", image: "/images/bed.jpg", link: "/products/bed" },
// ];

export default function Home() {
  return (
    <>
      <StructuredData type="organization" data={{}} />
      <StructuredData type="website" data={{}} />
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <FurnitureCategory />
      <WhySectionUnisonic />
      <Portfolio />
      <ContactUs />
      <Footer />
    </>
  );
}
