import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ChristmasSale from "@/components/ChristmasSale";
import { generatePageMetadata } from "@/utils/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Seasonal Offers: Christmas Savings on Furniture",
  description:
    "Unisonic Seasonal Offers: Christmas savings on every listed piece until 16 January 2027. Wardrobes, TV units, display cabinets, dressing tables and office furniture made in our Piliyandala workshop.",
  path: "/seasonal-offers",
  keywords: [
    "furniture sale Sri Lanka",
    "furniture offers Sri Lanka",
    "Christmas furniture sale",
    "wardrobe sale Colombo",
    "office furniture sale",
    "Unisonic Seasonal Offers",
  ],
});

export default function SeasonalOffersPage() {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <main className="flex-grow pt-20">
        <ChristmasSale />
      </main>
      <Footer />
    </div>
  );
}
