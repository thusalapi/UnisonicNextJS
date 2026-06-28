import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "../../public/logo.png";

const Footer = () => {
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Collections", href: "/products" },
    { label: "Blog", href: "/blogs" },
    { label: "Contact", href: "/contact" },
  ];

  const collections = [
    { label: "Living Room", href: "/products/living-room" },
    { label: "Office", href: "/products/office" },
    { label: "Pantry Cupboard", href: "/products/pantry-cupboard" },
    { label: "Children", href: "/products/children" },
    { label: "Under Staircase", href: "/products/under-stairbase-cabinets" },
    { label: "Custom Made", href: "/products/custom-made" },
  ];

  return (
    <footer className="bg-brand text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="bg-white rounded-xl px-4 py-2.5 inline-block mb-4">
              <Image
                src={logo}
                alt="Unisonic Furniture"
                width={120}
                height={34}
                className="h-8 w-auto object-contain"
              />
            </div>
            <p className="text-brand-100 text-sm leading-relaxed mb-5 max-w-xs">
              Crafting bespoke furniture solutions since 1995. Premium
              craftsmanship. Enduring quality. Your vision, our expertise.
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com/unisonicsolutions"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <FaFacebookF size={14} />
              </a>
              <a
                href="https://www.instagram.com/unisonicfurniture/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <FaInstagram size={14} />
              </a>
              <a
                href="https://www.linkedin.com/company/unisonic-interior-solution-pvt-limited"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <FaLinkedinIn size={14} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-brand-100 mb-5">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-brand-100 mb-5">
              Collections
            </h4>
            <ul className="space-y-2.5">
              {collections.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm text-white/80 hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs uppercase tracking-widest font-semibold text-brand-100 mb-5">
              Get in Touch
            </h4>
            <ul className="space-y-3.5">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" />
                <span className="text-sm text-white/80">
                  173A, Siddamulla, Piliyandala, Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="flex-shrink-0 text-gold" />
                <a
                  href="tel:+94777878663"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  +94 777 878 663
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="flex-shrink-0 text-gold" />
                <a
                  href="mailto:info@unisonic.lk"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  info@unisonic.lk
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center px-5 py-2.5 bg-gold text-white text-sm font-semibold rounded-full hover:bg-gold-dark transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/50">
            &copy; {year} Unisonic Interior Solutions Pvt Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-xs text-white/60 hover:text-white transition-colors"
            >
              Privacy &amp; Cookie Policy
            </Link>
            <span className="text-xs text-white/40">
              Crafting premium furniture since 1995
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
