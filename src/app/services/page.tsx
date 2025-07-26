import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import React from "react";
import { FaCouch, FaPencilRuler, FaHome } from "react-icons/fa";
import { generatePageMetadata, furnitureKeywords } from "@/utils/seo";
import type { Metadata } from "next";

export const metadata: Metadata = generatePageMetadata({
  title: "Furniture Design Services - Custom Design & Interior Consultation",
  description:
    "Comprehensive furniture design services including custom furniture design, interior design consultation, and space planning. Transform your space with our expert team.",
  path: "/services",
  keywords: [
    ...furnitureKeywords.general,
    "furniture design services",
    "interior design consultation",
    "space planning services",
    "custom furniture design",
    "bespoke furniture services",
    "furniture consultation",
    "design services Sri Lanka",
    "interior design solutions",
  ],
});

const services = [
  {
    icon: FaCouch,
    title: "Custom Furniture Design",
    description:
      "We create bespoke furniture pieces tailored to your specific needs and style preferences.",
  },
  {
    icon: FaPencilRuler,
    title: "Interior Design Consultation",
    description:
      "Our expert designers help you create cohesive, beautiful spaces that reflect your personality.",
  },
  {
    icon: FaHome,
    title: "Space Planning",
    description:
      "We optimize your living or working areas for maximum functionality and aesthetic appeal.",
  },
];

const getStepDescription = (step: string) => {
  const descriptions = {
    Consultation:
      "We discuss your needs, preferences, and project requirements",
    Design: "Our team creates detailed designs based on your vision",
    Creation: "Expert craftsmen bring your furniture to life",
    Delivery: "Your custom pieces are carefully delivered and installed",
  };
  return descriptions[step as keyof typeof descriptions];
};

const ServicesPage = () => {
  return (
    <div className="bg-gray-200">
      <Navbar textColor="text-black" />
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-5xl font-bold text-gray-800 mb-12 text-center mt-44">
          Our Services
        </h1>

        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex flex-col items-center text-center"
              >
                <div className="bg-green-100 p-4 rounded-full mb-6">
                  <service.icon className="text-5xl text-green-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">
                  {service.title}
                </h2>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-24">
          <h2 className="text-4xl font-bold text-gray-800 mb-16 text-center">
            Our Process
          </h2>
          <div className="relative max-w-7xl mx-auto px-8">
            {/* Horizontal line */}
            <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-green-600"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {["Consultation", "Design", "Creation", "Delivery"].map(
                (step, index) => (
                  <div
                    key={index}
                    className="relative flex flex-col items-center"
                  >
                    {/* Timeline point */}
                    <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full w-16 h-16 flex items-center justify-center z-10 mb-8 shadow-lg">
                      <span className="text-xl font-bold">{index + 1}</span>
                    </div>

                    {/* Content */}
                    <div className="w-full">
                      <div className="p-6 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 min-h-[180px] transform hover:scale-105 border border-gray-100">
                        <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
                          {step}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed text-center">
                          {getStepDescription(step)}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        <div className="mt-24 text-center mb-6">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 mb-8">
            Contact us today for a free consultation and quote.
          </p>
          <Link href="/contact">
            <button className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition duration-300">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;
