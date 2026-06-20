import React from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import aboutus from "@/assets/images/aboutus.png";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "About",
  description:
    "Learn about Unisonic's 30-year journey in furniture design and manufacturing. Founded in 1995, we've been creating innovative, high-quality custom furniture in Sri Lanka with expert craftsmanship.",
  path: "/about",
  keywords: [
    ...furnitureKeywords.general,
    "furniture company history",
    "Sri Lankan furniture manufacturer",
    "furniture craftsmanship",
    "furniture design expertise",
    "established furniture company",
    "furniture innovation",
    "quality furniture maker",
  ],
});

const AboutPage = () => {
  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />
      <main className="flex-grow pt-20">
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal">
              About Unisonic
            </h1>
            <p className="text-stone mt-2">
              Premium furniture craftsmanship since 1995
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center mb-16">
            <div>
              <Image
                src={aboutus}
                alt="Unisonic workshop"
                width={600}
                height={400}
                className="rounded-2xl shadow-card w-full"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                Our Story
              </h2>
              <p className="text-stone mb-4 leading-relaxed">
                Founded in 1995, Unisonic has been at the forefront of innovative
                furniture design and manufacturing. Our journey began with a
                passion for creating unique, high-quality pieces that blend
                functionality with aesthetic appeal.
              </p>
              <p className="text-stone mb-6 leading-relaxed">
                Over the years, we&apos;ve grown from a small workshop to a
                leading name in the furniture industry, never losing sight of our
                commitment to craftsmanship and customer satisfaction.
              </p>
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">
                Our Mission
              </h2>
              <p className="text-stone leading-relaxed">
                At Unisonic, our mission is to transform living spaces with
                thoughtfully designed, meticulously crafted furniture. We strive
                to combine traditional techniques with modern innovation, creating
                pieces that are not just functional, but also works of art.
              </p>
            </div>
          </div>

          <div className="pb-8">
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-8">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Quality",
                  description:
                    "We never compromise on the quality of our materials or craftsmanship.",
                },
                {
                  title: "Innovation",
                  description:
                    "We constantly push the boundaries of design and functionality.",
                },
                {
                  title: "Sustainability",
                  description:
                    "We&apos;re committed to environmentally responsible practices in our production.",
                },
              ].map((value, index) => (
                <div
                  key={index}
                  className="bg-white border border-cream-300 p-7 rounded-2xl shadow-card"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-50 flex items-center justify-center mb-4">
                    <span className="text-brand font-bold text-sm">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">
                    {value.title}
                  </h3>
                  <p className="text-stone text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
