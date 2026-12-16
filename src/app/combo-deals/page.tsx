import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ComboDeals from "@/components/ComboDeals";
import { generatePageMetadata } from "@/utils/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Combo Deals: Save More on Furniture Sets",
  description:
    "Unisonic combo deals: buy two matching pieces together and save more, until 16 January 2027. Wardrobes, chests, office desks, locker cupboards, dressing tables and TV units made in our Piliyandala workshop.",
  path: "/combo-deals",
  keywords: [
    "furniture combo deals Sri Lanka",
    "furniture set offer",
    "wardrobe and chest offer",
    "office furniture combo",
    "Unisonic combo deals",
  ],
});

export default function ComboDealsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <main className="flex-grow pt-20">
        <ComboDeals />
      </main>
      <Footer />
    </div>
  );
}
