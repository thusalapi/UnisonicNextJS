import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { MapPin, Phone, Mail } from "lucide-react";
import logo from "../../public/logo.png";
import FooterScene from "./FooterScene";
import {
  KANDANA_PHONE_DISPLAY,
  KANDANA_PHONE_TEL,
  LANDLINE_DISPLAY,
  LANDLINE_TEL,
  PHONE_DISPLAY,
  PHONE_TEL,
} from "@/lib/contact";

const Footer = () => {
  const year = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Our Collections", href: "/products" },
    { label: "Blog", href: "/blogs" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact", href: "/contact" },
  ];

  const collections = [
    { label: "Living Room", href: "/products/living-room" },
    { label: "Office", href: "/products/office" },
    { label: "Pantry Cupboard", href: "/products/pantry-cupboard" },
    { label: "Children", href: "/products/children" },
    { label: "Under Staircase", href: "/products/under-staircase-cabinets" },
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
            <h3 className="text-xs uppercase tracking-widest font-semibold text-brand-100 mb-5">
              Quick Links
            </h3>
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
            <h3 className="text-xs uppercase tracking-widest font-semibold text-brand-100 mb-5">
              Collections
            </h3>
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
            <h3 className="text-xs uppercase tracking-widest font-semibold text-brand-100 mb-5">
              Get in Touch
            </h3>
            <ul className="space-y-3.5">
              {/* The main number for customers (calls and WhatsApp) comes first and stands out */}
              <li className="flex items-start gap-3">
                <Phone size={15} className="mt-1 flex-shrink-0 text-gold" />
                <a href={PHONE_TEL} className="group">
                  <span className="block text-base font-semibold text-white group-hover:text-gold-light transition-colors">
                    {PHONE_DISPLAY}
                  </span>
                  <span className="block text-xs text-white/60">Call or WhatsApp</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" />
                <span className="text-sm text-white/80">
                  <span className="block text-xs text-white/50">Main showroom</span>
                  314, Colombo Road, Kandana
                  <a href={KANDANA_PHONE_TEL} className="block hover:text-white transition-colors">
                    {KANDANA_PHONE_DISPLAY}
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={15} className="mt-0.5 flex-shrink-0 text-gold" />
                <span className="text-sm text-white/80">
                  <span className="block text-xs text-white/50">Office &amp; workshop</span>
                  173A, Siddamulla, Piliyandala
                  <a href={LANDLINE_TEL} className="block hover:text-white transition-colors">
                    {LANDLINE_DISPLAY} <span className="text-white/50">(office)</span>
                  </a>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="flex-shrink-0 text-gold" />
                <a
                  href="mailto:unisonic.enquiries@gmail.com"
                  className="text-sm text-white/80 hover:text-white transition-colors"
                >
                  unisonic.enquiries@gmail.com
                </a>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center px-5 py-2.5 bg-gold text-brand-dark text-sm font-semibold rounded-full hover:bg-gold-light transition-colors"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Our pieces, drawn in gold */}
      <FooterScene />

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 pb-20 min-[521px]:pb-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/70">
            &copy; {year} Unisonic Interior Solutions (Pvt) Ltd. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-xs text-white/70 hover:text-white transition-colors"
            >
              Privacy &amp; Cookie Policy
            </Link>
            <span className="text-xs text-white/70">
              Crafting premium furniture since 1995
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
