import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

import livingImg1 from "@/assets/images/living/live1.png";
import officeImg1 from "@/assets/images/office/1.png";
import childrenImg1 from "@/assets/images/children/children1.png";
import pantryImg1 from "@/assets/images/pantry/pantry1.png";
import stairImg1 from "@/assets/images/stair/stair1.png";
import customImg1 from "@/assets/images/custom/wardobes1.png";

export const metadata: Metadata = generatePageMetadata({
  title: "Custom Furniture Products - Living Room, Office & More",
  description:
    "Explore Unisonic's extensive range of custom furniture including living room, office, pantry cupboards, children's furniture, under staircase cabinets, and bespoke designs.",
  path: "/products",
  keywords: [
    ...furnitureKeywords.general,
    ...furnitureKeywords.home,
    ...furnitureKeywords.office,
    ...furnitureKeywords.pantry,
    ...furnitureKeywords.custom,
    "furniture categories",
    "living room furniture",
    "children furniture",
    "staircase storage",
    "furniture collections",
  ],
});

const categories = [
  {
    name: "Living Room",
    description: "Stylish and comfortable furniture for your living space.",
    image: livingImg1,
  },
  {
    name: "Office",
    description:
      "Functional and ergonomic solutions for your work environment.",
    image: officeImg1,
  },
  {
    name: "Pantry Cupboard",
    description: "Efficient storage solutions for your kitchen and pantry.",
    image: pantryImg1,
  },
  {
    name: "Children",
    description: "Fun and safe furniture designed for kids of all ages.",
    image: childrenImg1,
  },
  {
    name: "Under Staircase Cabinets",
    description: "Clever storage options to maximize space under staircases.",
    image: stairImg1,
  },
  {
    name: "Custom Made",
    description:
      "Bespoke furniture tailored to your specific needs and preferences.",
    image: customImg1,
  },
];

const CategoryPage = ({ params }: { params: { category: string } }) => {
  const currentCategory = categories.find(
    (cat) => cat.name.toLowerCase() === params.category
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-200">
      <Navbar textColor="text-black" />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-5xl font-bold text-gray-800 mb-12 text-center mt-44">
            Explore Collection
          </h1>
          {currentCategory && (
            <p className="text-xl text-gray-600 mb-8 text-center max-w-2xl mx-auto">
              {currentCategory.description}
            </p>
          )}

          <div className="mt-16 mb-24">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6 mt-10">
              Our Categories
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map(({ name, description, image }) => (
                <CategoryCard
                  key={name}
                  name={name}
                  description={description}
                  image={image}
                />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
