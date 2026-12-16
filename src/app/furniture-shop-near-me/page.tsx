import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { KANDANA_PHONE_DISPLAY, LANDLINE_DISPLAY, OPENING_HOURS, PHONE_DISPLAY } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Furniture Shop Near Me in Sri Lanka",
  description:
    "Looking for a furniture shop near you in Sri Lanka? Visit Unisonic Interior Solutions in Kandana & Piliyandala. Custom furniture, office furniture, home furniture with expert craftsmanship since 1995.",
  keywords: [
    "furniture shop near me",
    "furniture store near me Sri Lanka",
    "custom furniture shop Colombo",
    "office furniture near me",
    "home furniture store Piliyandala",
    "furniture showroom Kandana",
    "best furniture shop Sri Lanka",
    "local furniture store",
    "furniture shop Colombo",
    "custom wardrobe near me",
  ],
  alternates: {
    canonical: "https://unisonic.lk/furniture-shop-near-me",
  },
  openGraph: {
    title: "Furniture Shop Near Me | Unisonic Furniture",
    description:
      "Visit our main furniture showroom in Kandana, or our office and workshop in Piliyandala, for custom, office and home furniture.",
    url: "https://unisonic.lk/furniture-shop-near-me",
    type: "website",
    images: [{ url: "https://unisonic.lk/images/unisonic.png", alt: "Unisonic Furniture" }],
  },
};

export default function FurnitureShopNearMe() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <main className="flex-grow pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
            Furniture Shop Near You in Sri Lanka
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-green-800">
              Visit Us
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Piliyandala Location */}
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Piliyandala Office &amp; Workshop
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Address:</strong> 173A, Siddamulla, Piliyandala, Sri
                    Lanka
                  </p>
                  <p>
                    <strong>Phone:</strong> {PHONE_DISPLAY} (call & WhatsApp) · {LANDLINE_DISPLAY} (office)
                  </p>
                  <p>
                    <strong>Email:</strong> unisonic.enquiries@gmail.com
                  </p>
                  <p>
                    <strong>Hours ({OPENING_HOURS.piliyandala.label}):</strong> {OPENING_HOURS.piliyandala.short}
                  </p>
                </div>
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Services Available:</h4>
                  <ul className="list-disc list-inside text-sm text-gray-600">
                    <li>Custom furniture consultation</li>
                    <li>Office furniture solutions</li>
                    <li>Home furniture display</li>
                    <li>Interior design services</li>
                  </ul>
                </div>
              </div>

              {/* Kandana Location */}
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Kandana Showroom (main showroom)
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Address:</strong> 314, Colombo Road, Kandana, Sri
                    Lanka
                  </p>
                  <p>
                    <strong>Phone:</strong> {PHONE_DISPLAY} (call & WhatsApp) · {KANDANA_PHONE_DISPLAY} (showroom)
                  </p>
                  <p>
                    <strong>Email:</strong> unisonic.enquiries@gmail.com
                  </p>
                  <p>
                    <strong>Hours ({OPENING_HOURS.kandana.label}):</strong> {OPENING_HOURS.kandana.short}
                  </p>
                </div>
                <div className="mt-4">
                  <h4 className="font-semibold mb-2">Specialties:</h4>
                  <ul className="list-disc list-inside text-sm text-gray-600">
                    <li>Pantry cupboards</li>
                    <li>Living room furniture</li>
                    <li>Bedroom solutions</li>
                    <li>Custom wardrobes</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Why Choose Us Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-green-800">
              Why Choose Unisonic for Your Furniture Needs?
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🏆</span>
                </div>
                <h3 className="font-semibold mb-2">28+ Years Experience</h3>
                <p className="text-gray-600 text-sm">
                  Trusted furniture craftsmanship since 1995
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📍</span>
                </div>
                <h3 className="font-semibold mb-2">Convenient Locations</h3>
                <p className="text-gray-600 text-sm">
                  Easy access from Colombo, Piliyandala & Negombo
                </p>
              </div>

              <div className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="font-semibold mb-2">Custom Solutions</h3>
                <p className="text-gray-600 text-sm">
                  Tailored furniture for your specific needs
                </p>
              </div>
            </div>
          </div>

          {/* Areas We Serve */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-6 text-green-800">
              Areas We Serve
            </h2>

            <div className="grid md:grid-cols-4 gap-4">
              {[
                "Colombo",
                "Piliyandala",
                "Negombo",
                "Kandana",
                "Mount Lavinia",
                "Dehiwala",
                "Moratuwa",
                "Panadura",
                "Kalutara",
                "Gampaha",
                "Kelaniya",
                "Maharagama",
                "Kotte",
                "Battaramulla",
                "Rajagiriya",
                "Nugegoda",
              ].map((area) => (
                <div
                  key={area}
                  className="bg-gray-50 p-3 rounded text-center text-sm"
                >
                  {area}
                </div>
              ))}
            </div>

            <p className="text-center text-gray-600 mt-6">
              Can&apos;t find your area? Delivery is free within about 25 km of
              our Kandana showroom or Piliyandala workshop, and we can arrange
              delivery further away on request.
            </p>
          </div>
        </div>
      </div>
      </main>

      <Footer />
    </div>
  );
}
