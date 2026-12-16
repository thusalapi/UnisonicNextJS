import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ComboDetail from "@/components/ComboDetail";
import { generatePageMetadata } from "@/utils/seo";
import { comboById, comboName, comboPath, combos } from "@/lib/combos";
import { PROMOTION, formatRupees } from "@/lib/promotion";

export function generateStaticParams() {
  return combos.map((c) => ({ id: c.id }));
}

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const combo = comboById(params.id);
  if (!combo) return { title: "Combo not found" };
  const [a, b] = combo.items;
  const name = comboName(combo);
  return generatePageMetadata({
    title: `${combo.short} Combo Deal | Save ${formatRupees(combo.saving)}`,
    description: `${name}: both for ${formatRupees(combo.price)} instead of ${formatRupees(combo.total)} until ${PROMOTION.endLabel}. Made in our Piliyandala workshop, ready in 5–7 working days, free delivery within 25 km.`,
    path: comboPath(combo),
    keywords: [a.name.toLowerCase(), b.name.toLowerCase(), "furniture combo deal", "furniture set Sri Lanka", "Unisonic combo deals"],
  });
}

export default function ComboPage({ params }: { params: { id: string } }) {
  const combo = comboById(params.id);
  if (!combo) notFound();
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <main className="flex-grow pt-20">
        <ComboDetail combo={combo} />
      </main>
      <Footer />
    </div>
  );
}
