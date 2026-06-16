"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  MessageSquare,
  Headphones,
  CheckCircle,
} from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    detail: "support@shopify.com",
    sub: "We reply within 24 hours",
    href: "mailto:support@shopify.com",
  },
  {
    icon: Phone,
    title: "Call Us",
    detail: "+1 (800) 555-0199",
    sub: "Mon–Fri, 9am–6pm EST",
    href: "tel:+18005550199",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    detail: "123 Commerce Street",
    sub: "New York, NY 10001",
    href: "https://maps.google.com",
  },
  {
    icon: Clock,
    title: "Business Hours",
    detail: "Mon – Sat: 9am – 8pm",
    sub: "Sunday: 10am – 6pm",
  },
];

const subjects = [
  "General Inquiry",
  "Order Support",
  "Returns & Refunds",
  "Product Question",
  "Partnership",
  "Other",
];

const faqs = [
  { q: "How long does shipping take?", a: "Standard shipping takes 3–5 business days. Free on orders over $50." },
  { q: "What is your return policy?", a: "We offer hassle-free 30-day returns on most items." },
  { q: "How do I track my order?", a: "You'll receive a tracking link via email once your order ships." },
];

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const emptyForm: FormData = { name: "", email: "", subject: "", message: "" };

export default function ContactContent() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.subject) e.subject = "Please select a subject";
    if (!form.message.trim()) e.message = "Message is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) setSubmitted(true);
  };

  if (submitted) {
    return (
      <>
        <PageHero
          title="Contact Us"
          breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
        />
        <div className="max-w-lg mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-green-light flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-green-dark" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Message Sent!</h2>
          <p className="text-gray-text mb-8">
            Thank you for reaching out. Our team will get back to you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
            <Link href="/shop">
              <Button>Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHero
        title="Contact Us"
        description="Have a question or need help? We're here for you. Reach out and our team will respond as soon as possible."
        breadcrumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10 sm:mb-14">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className="p-5 sm:p-6 border border-gray-border rounded-xl hover:shadow-sm transition-shadow bg-white"
            >
              <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center mb-4">
                <item.icon className="w-5 h-5 text-green-dark" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-semibold mb-1">{item.title}</h3>
              {item.href ? (
                <a href={item.href} className="text-sm font-medium hover:underline">
                  {item.detail}
                </a>
              ) : (
                <p className="text-sm font-medium">{item.detail}</p>
              )}
              <p className="text-xs text-gray-text mt-1">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          <div className="lg:col-span-3">
            <div className="border border-gray-border rounded-xl p-6 sm:p-8 bg-white">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-beige flex items-center justify-center">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold">Send Us a Message</h2>
                  <p className="text-sm text-gray-text">Fill out the form and we&apos;ll be in touch</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={cn(
                        "w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-dark/30",
                        errors.name ? "border-red-400" : "border-gray-border"
                      )}
                      placeholder="John Doe"
                    />
                    {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={cn(
                        "w-full px-4 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-dark/30",
                        errors.email ? "border-red-400" : "border-gray-border"
                      )}
                      placeholder="john@example.com"
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-sm font-medium mb-1.5">
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={form.subject}
                    onChange={(e) => update("subject", e.target.value)}
                    className={cn(
                      "w-full px-4 py-2.5 border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-dark/30",
                      errors.subject ? "border-red-400" : "border-gray-border"
                    )}
                  >
                    <option value="">Select a subject</option>
                    {subjects.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.subject && <p className="text-xs text-red-500 mt-1">{errors.subject}</p>}
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => update("message", e.target.value)}
                    className={cn(
                      "w-full px-4 py-2.5 border rounded-lg text-sm resize-none focus:outline-none focus:ring-2 focus:ring-green-dark/30",
                      errors.message ? "border-red-400" : "border-gray-border"
                    )}
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="w-4 h-4" />
                  Send Message
                </Button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <div className="border border-gray-border rounded-xl p-6 bg-beige/50">
              <div className="flex items-center gap-3 mb-4">
                <Headphones className="w-5 h-5 text-green-dark" aria-hidden="true" />
                <h2 className="font-semibold">Quick Help</h2>
              </div>
              <p className="text-sm text-gray-text mb-4">
                Check our FAQs below for instant answers to common questions.
              </p>
              <Link href="/shop" className="text-sm font-medium text-green-dark hover:underline">
                Browse our shop →
              </Link>
            </div>

            <div className="border border-gray-border rounded-xl overflow-hidden bg-white">
              <div className="px-5 py-4 border-b border-gray-border bg-gray-light">
                <h2 className="font-semibold text-sm">Frequently Asked Questions</h2>
              </div>
              <div className="divide-y divide-gray-border">
                {faqs.map((faq, i) => (
                  <div key={faq.q}>
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full px-5 py-4 text-left text-sm font-medium flex items-center justify-between gap-3 hover:bg-gray-light/50 transition-colors"
                      aria-expanded={openFaq === i}
                    >
                      {faq.q}
                      <span className={cn("text-gray-text transition-transform shrink-0 text-lg", openFaq === i && "rotate-45")}>+</span>
                    </button>
                    {openFaq === i && (
                      <p className="px-5 pb-4 text-sm text-gray-text -mt-1">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gray-border rounded-xl overflow-hidden h-48 sm:h-56 bg-gray-light relative">
              <iframe
                title="Store location map"
                src="https://maps.google.com/maps?q=New+York+NY&output=embed"
                className="w-full h-full border-0 grayscale opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
