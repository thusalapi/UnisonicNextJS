import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Furniture Shop Near Me | Unisonic Interior Solutions Sri Lanka",
  description:
    "Looking for a furniture shop near you in Sri Lanka? Visit Unisonic Interior Solutions in Piliyandala & Negombo. Custom furniture, office furniture, home furniture with expert craftsmanship since 1995.",
  keywords: [
    "furniture shop near me",
    "furniture store near me Sri Lanka",
    "custom furniture shop Colombo",
    "office furniture near me",
    "home furniture store Piliyandala",
    "furniture showroom Negombo",
    "best furniture shop Sri Lanka",
    "local furniture store",
    "furniture shop Colombo",
    "custom wardrobe near me",
  ],
  openGraph: {
    title: "Furniture Shop Near Me | Unisonic Interior Solutions",
    description:
      "Visit our furniture showrooms in Piliyandala & Negombo for custom furniture, office furniture, and home furniture solutions.",
  },
};

export default function FurnitureShopNearMe() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
            Furniture Shop Near You in Sri Lanka
          </h1>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-6 text-green-800">
              Visit Our Showrooms
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Piliyandala Location */}
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Piliyandala Showroom
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Address:</strong> 173A, Siddamulla, Piliyandala, Sri
                    Lanka
                  </p>
                  <p>
                    <strong>Phone:</strong> +94 777 878 663
                  </p>
                  <p>
                    <strong>Email:</strong> unisonic.enquiries@gmail.com
                  </p>
                  <p>
                    <strong>Hours:</strong> Monday - Saturday: 8:00 AM - 6:00 PM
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

              {/* Negombo Location */}
              <div className="border rounded-lg p-6">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">
                  Kandana Branch
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>Address:</strong> 246, Negombo Road, Kandana,
                    Negombo, Sri Lanka
                  </p>
                  <p>
                    <strong>Phone:</strong> +94 777 878 663
                  </p>
                  <p>
                    <strong>Email:</strong> unisonic.enquiries@gmail.com
                  </p>
                  <p>
                    <strong>Hours:</strong> Monday - Saturday: 8:00 AM - 6:00 PM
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
              Can&apos;t find your area? We provide island-wide delivery for
              custom furniture orders.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
