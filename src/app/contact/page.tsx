"use client";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  ArrowRight,
  AlertCircle,
} from "lucide-react";
import { sendEnquiry } from "@/lib/emailjs";
import {
  KANDANA_PHONE_DISPLAY,
  KANDANA_PHONE_TEL,
  LANDLINE_DISPLAY,
  LANDLINE_TEL,
  OPENING_HOURS,
  PHONE_DISPLAY,
  PHONE_HOURS,
  PHONE_TEL,
  buildWhatsAppMessageUrl,
  buildWhatsAppUrl,
} from "@/lib/contact";
import { FaWhatsapp } from "react-icons/fa";
import { trackContactFormSubmission } from "@/utils/analytics";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Contact" },
];

const contactDetails = [
  {
    icon: Mail,
    label: "Email Us",
    value: "unisonic.enquiries@gmail.com",
    href: "mailto:unisonic.enquiries@gmail.com",
    detail: "We reply within one business day",
  },
  {
    icon: Phone,
    label: "Call Us",
    value: PHONE_DISPLAY,
    href: PHONE_TEL,
    detail: `Calls & WhatsApp · ${PHONE_HOURS}`,
  },
  {
    icon: MapPin,
    label: "Kandana Showroom",
    value: "314, Colombo Road, Kandana",
    href: "https://maps.google.com/?q=314+Colombo+Road+Kandana+Sri+Lanka",
    detail: "Our main showroom",
    phone: { display: KANDANA_PHONE_DISPLAY, tel: KANDANA_PHONE_TEL },
  },
  {
    icon: MapPin,
    label: "Piliyandala Office & Workshop",
    value: "173A, Siddamulla, Piliyandala",
    href: "https://maps.google.com/?q=Unisonic+Interior+Solutions+Piliyandala",
    detail: "Office and workshop. Visit and buy here too",
    phone: { display: `${LANDLINE_DISPLAY} (office)`, tel: LANDLINE_TEL },
  },
];

const interests = [
  "Custom furniture order",
  "Bedroom furniture",
  "Living room furniture",
  "Office furniture",
  "Pantry cupboard",
  "Design consultation",
  "Space planning",
  "General enquiry",
];

// Sri Lankan phone numbers: exactly 10 digits starting with 0
// (mobiles 07X XXX XXXX, landlines such as 011 XXX XXXX).
const isValidSriLankanPhone = (value: string) => /^0[1-9]\d{8}$/.test(value);

const PHONE_ERROR =
  "Please enter a 10-digit Sri Lankan number starting with 0, e.g. 0771234567";

// A real email shape: name@domain.tld (no spaces, a dot in the domain).
const isValidEmail = (value: string) =>
  /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[a-zA-Z]{2,}$/.test(value.trim());

const EMAIL_ERROR = "Please enter a valid email address, e.g. name@example.com";

const NAME_MAX = 100;
const MESSAGE_MAX = 2000;

type FormData = {
  name: string;
  email: string;
  phone: string;
  interest: string;
  message: string;
};

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    interest: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [phoneError, setPhoneError] = useState("");
  const [emailError, setEmailError] = useState("");
  // Spam trap: real visitors never see or fill this field.
  const [honeypot, setHoneypot] = useState("");

  // Pre-fill the form when coming from a product page (/contact?product=...&category=...)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get("product");
    if (!product) return;
    const category = params.get("category") ?? "";
    const interestByCategory: Record<string, string> = {
      bedroom: "Bedroom furniture",
      "living-room": "Living room furniture",
      office: "Office furniture",
      "pantry-cupboard": "Pantry cupboard",
      "custom-made": "Custom furniture order",
    };
    setFormData((current) => ({
      ...current,
      interest: interestByCategory[category] ?? "General enquiry",
      message: current.message || `I'm interested in ${product}. `,
    }));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name } = e.target;
    let { value } = e.target;
    if (name === "phone") {
      // Digits only: letters, spaces and symbols can't be typed
      let digits = value.replace(/\D/g, "");
      // Pasted international format (+94 / 0094 / 94) becomes the local 0 format
      if (digits.startsWith("0094")) digits = "0" + digits.slice(4);
      else if (digits.startsWith("94") && digits.length >= 11) digits = "0" + digits.slice(2);
      value = digits.slice(0, 10);
      setPhoneError("");
    }
    if (name === "email") setEmailError("");
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    // Bots fill hidden fields; pretend success without sending anything.
    if (honeypot) {
      setIsSubmitted(true);
      return;
    }

    // Phone is required (most customers prefer a call or WhatsApp) and must be a
    // valid Sri Lankan number; email is optional, but if given it must be real
    const emailInvalid = Boolean(formData.email.trim()) && !isValidEmail(formData.email);
    const phoneInvalid = !isValidSriLankanPhone(formData.phone);
    setEmailError(emailInvalid ? EMAIL_ERROR : "");
    setPhoneError(phoneInvalid ? PHONE_ERROR : "");
    if (emailInvalid || phoneInvalid) return;

    setIsSubmitting(true);
    setSubmitError(false);
    try {
      await sendEnquiry({ ...formData, page: window.location.href });
      setIsSubmitted(true);
      try {
        trackContactFormSubmission("contact_form");
      } catch {
        // Analytics must never block a successful enquiry.
      }
    } catch (error) {
      console.error("Contact form failed to send:", error);
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-cream">
      <Navbar />

      <main className="flex-grow pt-20">
        {/* ── Page Header ── */}
        <div className="bg-white border-b border-cream-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-5 max-w-2xl">
              <div className="text-xs text-brand uppercase tracking-widest font-semibold mb-3">
                Get in Touch
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-charcoal leading-tight">
                Let&apos;s talk about
                <br className="hidden sm:block" /> your space
              </h1>
              <p className="text-stone mt-4 text-sm leading-relaxed max-w-lg">
                Whether you have a clear brief or just an idea, reach out. Our
                design team will help you figure out the rest — no obligation,
                no pressure.
              </p>
            </div>

            {/* WhatsApp first: how most customers prefer to reach us */}
            <a
              href={buildWhatsAppMessageUrl("Hi Unisonic, I'd like to ask about furniture for my space.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 max-w-3xl rounded-2xl bg-[#15803D] hover:bg-[#166534] text-white p-5 sm:p-6 transition-colors"
            >
              <span className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                <FaWhatsapp size={26} aria-hidden="true" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold text-lg">Chat with us on WhatsApp</span>
                <span className="block text-sm text-white/80">
                  The quickest way to ask a question, share photos or send your measurements.{" "}
                  <span className="whitespace-nowrap">{PHONE_DISPLAY}</span>
                </span>
              </span>
              <span className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full bg-white text-[#15803D] font-semibold text-sm px-5 py-2.5">
                Start chat <ArrowRight size={16} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

        {/* ── Contact Info Cards ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {contactDetails.map(({ icon: Icon, label, value, href, detail, phone }) => (
              <div
                key={label}
                className="group relative bg-white rounded-2xl border border-cream-300 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-brand/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-brand" />
                </div>
                <div>
                  <div className="text-xs text-stone uppercase tracking-wider mb-1">
                    {label}
                  </div>
                  {/* The whole card opens this link; the phone number below is its own link */}
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block text-sm font-semibold text-charcoal group-hover:text-brand transition-colors leading-snug after:absolute after:inset-0 after:rounded-2xl"
                  >
                    {value}
                  </a>
                  <div className="text-xs text-stone mt-1">{detail}</div>
                  {phone && (
                    <a
                      href={phone.tel}
                      className="relative z-10 inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-brand hover:underline"
                    >
                      <Phone size={12} aria-hidden="true" />
                      {phone.display}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Form + Map ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* Form — 3 cols */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl border border-cream-300 shadow-card p-8 sm:p-10">
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-12 gap-5">
                    <div className="w-16 h-16 rounded-full bg-brand/10 flex items-center justify-center">
                      <CheckCircle size={32} className="text-brand" />
                    </div>
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-charcoal mb-2">
                        Message received
                      </h2>
                      <p className="text-stone text-sm leading-relaxed max-w-xs mx-auto">
                        Thank you for reaching out. One of our team will be in
                        touch within one business day.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({
                          name: "",
                          email: "",
                          phone: "",
                          interest: "",
                          message: "",
                        });
                      }}
                      className="text-sm text-brand font-medium hover:text-brand-dark transition-colors"
                    >
                      Send another message →
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="font-serif text-2xl font-semibold text-charcoal mb-1">
                        Send us a message
                      </h2>
                      <p className="text-stone text-sm">
                        Fill in the form and we&apos;ll get back to you within one
                        business day.
                      </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                      {/* Spam trap, hidden from people and screen readers */}
                      <div aria-hidden="true" className="hidden">
                        <label>
                          Leave this field empty
                          <input
                            type="text"
                            name="website"
                            tabIndex={-1}
                            autoComplete="off"
                            value={honeypot}
                            onChange={(e) => setHoneypot(e.target.value)}
                          />
                        </label>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Name */}
                        <div>
                          <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                            Full Name <span className="text-gold">*</span>
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            maxLength={NAME_MAX}
                            autoComplete="name"
                            required
                            placeholder="Your name"
                            className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream text-charcoal text-sm placeholder:text-stone/50 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors"
                          />
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                            Email Address <span className="text-stone font-normal normal-case tracking-normal">(optional)</span>
                          </label>
                          <input
                            type="email"
                            name="email"
                            inputMode="email"
                            autoComplete="email"
                            maxLength={100}
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => {
                              if (formData.email && !isValidEmail(formData.email)) {
                                setEmailError(EMAIL_ERROR);
                              }
                            }}
                            aria-invalid={emailError ? true : undefined}
                            aria-describedby={emailError ? "email-error" : undefined}
                            placeholder="you@example.com"
                            className={`w-full px-4 py-3 rounded-xl border bg-cream text-charcoal text-sm placeholder:text-stone/50 focus:outline-none focus:ring-2 transition-colors ${
                              emailError
                                ? "border-red-400 focus:ring-red-200 focus:border-red-500"
                                : "border-cream-300 focus:ring-brand/30 focus:border-brand"
                            }`}
                          />
                          {emailError && (
                            <p id="email-error" role="alert" className="mt-1.5 text-xs text-red-700">
                              {emailError}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Phone */}
                        <div>
                          <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                            Phone Number <span className="text-gold">*</span>
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            inputMode="numeric"
                            autoComplete="tel-national"
                            value={formData.phone}
                            onChange={handleChange}
                            onBlur={() => {
                              if (formData.phone && !isValidSriLankanPhone(formData.phone)) {
                                setPhoneError(PHONE_ERROR);
                              }
                            }}
                            required
                            aria-invalid={phoneError ? true : undefined}
                            aria-describedby={phoneError ? "phone-error" : undefined}
                            placeholder="0771234567"
                            className={`w-full px-4 py-3 rounded-xl border bg-cream text-charcoal text-sm placeholder:text-stone/50 focus:outline-none focus:ring-2 transition-colors ${
                              phoneError
                                ? "border-red-400 focus:ring-red-200 focus:border-red-500"
                                : "border-cream-300 focus:ring-brand/30 focus:border-brand"
                            }`}
                          />
                          {phoneError && (
                            <p id="phone-error" role="alert" className="mt-1.5 text-xs text-red-700">
                              {phoneError}
                            </p>
                          )}
                        </div>

                        {/* Interest */}
                        <div>
                          <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                            I&apos;m interested in
                          </label>
                          <select
                            name="interest"
                            value={formData.interest}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream text-charcoal text-sm focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors appearance-none"
                          >
                            <option value="">Select a topic</option>
                            {interests.map((i) => (
                              <option key={i} value={i}>
                                {i.charAt(0).toUpperCase() + i.slice(1)}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-xs font-semibold text-charcoal uppercase tracking-wider mb-2">
                          Message <span className="text-gold">*</span>
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          maxLength={MESSAGE_MAX}
                          aria-describedby="message-count"
                          required
                          rows={5}
                          placeholder="Tell us about your project — room size, furniture you need, timeline, or anything else that helps us understand what you're looking for."
                          className="w-full px-4 py-3 rounded-xl border border-cream-300 bg-cream text-charcoal text-sm placeholder:text-stone/50 focus:outline-none focus:ring-2 focus:ring-brand/30 focus:border-brand transition-colors resize-none"
                        />
                        <p
                          id="message-count"
                          className={`mt-1 text-right text-[11px] ${
                            formData.message.length >= MESSAGE_MAX ? "text-red-700" : "text-stone"
                          }`}
                        >
                          {formData.message.length.toLocaleString("en-US")} / {MESSAGE_MAX.toLocaleString("en-US")}
                        </p>
                      </div>

                      {submitError && (
                        <div
                          role="alert"
                          className="flex gap-3 items-start p-4 rounded-xl border border-red-200 bg-red-50 text-sm text-red-800"
                        >
                          <AlertCircle size={18} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                          <p>
                            Sorry, your message couldn&apos;t be sent. Please try again,
                            or{" "}
                            <a
                              href={buildWhatsAppUrl("/contact")}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-semibold underline"
                            >
                              message us on WhatsApp
                            </a>{" "}
                            or call{" "}
                            <a href={PHONE_TEL} className="font-semibold underline">
                              {PHONE_DISPLAY}
                            </a>
                            .
                          </p>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full flex items-center justify-center gap-2 px-8 py-3.5 bg-brand text-white font-semibold rounded-full hover:bg-brand-light transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                            Sending…
                          </>
                        ) : (
                          <>
                            Send Message
                            <Send size={15} />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Map + Hours — 2 cols */}
            <div className="lg:col-span-2 flex flex-col gap-5">
              {/* Map */}
              <div className="rounded-2xl overflow-hidden border border-cream-300 shadow-card flex-grow min-h-[320px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63385.41981197277!2d79.91916014083745!3d6.819769478624638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae251da45633345%3A0x866a9a8093c94550!2sUnisonic%20Interior%20Solutions%20(Pvt)%20Ltd!5e0!3m2!1sen!2slk!4v1706104639300!5m2!1sen!2slk"
                  width="100%"
                  height="100%"
                  style={{ border: "0", display: "block", minHeight: "320px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Unisonic Interior Solutions location map"
                />
              </div>

              {/* Hours Card */}
              <div className="bg-white rounded-2xl border border-cream-300 shadow-card p-6">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-xl bg-brand/10 flex items-center justify-center">
                    <Clock size={16} className="text-brand" />
                  </div>
                  <h3 className="font-serif text-base font-semibold text-charcoal">
                    Opening Hours
                  </h3>
                </div>
                {[OPENING_HOURS.kandana, OPENING_HOURS.piliyandala].map((place) => (
                  <div key={place.label} className="mb-5 last:mb-0">
                    <div className="text-xs uppercase tracking-widest font-semibold text-brand mb-2">
                      {place.label}
                    </div>
                    <div className="space-y-2.5">
                      {place.rows.map(({ day, hours }) => (
                        <div
                          key={day}
                          className="flex justify-between items-center text-sm border-b border-cream-200 pb-2.5 last:border-none last:pb-0"
                        >
                          <span className="text-stone">{day}</span>
                          <span
                            className={`font-medium ${
                              hours === "Closed" ? "text-stone/50" : "text-charcoal"
                            }`}
                          >
                            {hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="mt-5 pt-4 border-t border-cream-200">
                  <p className="text-xs text-stone leading-relaxed">
                    Walk-ins welcome. For a dedicated design session, we
                    recommend booking ahead.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── CTA Banner ── */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="bg-brand rounded-2xl px-8 sm:px-12 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-white">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold mb-1">
                Prefer to browse first?
              </h2>
              <p className="text-brand-100 text-sm">
                Explore our full range across seven furniture categories before
                reaching out.
              </p>
            </div>
            <Link
              href="/products"
              className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3 bg-white text-brand font-semibold rounded-full hover:bg-cream-100 transition-colors text-sm whitespace-nowrap"
            >
              View Collections
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
