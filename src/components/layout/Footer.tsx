"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Package,
  Award,
  Tag,
  Users,
  Mail,
  Truck,
  RotateCcw,
  Shield,
  Headphones,
} from "lucide-react";

const trustFeatures = [
  {
    icon: Package,
    title: "Wide Range of Products",
    description: "Find everything you need",
  },
  {
    icon: Award,
    title: "Best Quality",
    description: "We ensure top quality",
  },
  {
    icon: Tag,
    title: "Best Prices",
    description: "Unbeatable prices",
  },
  {
    icon: Users,
    title: "Trusted by Thousands",
    description: "Happy customers worldwide",
  },
];

const footerLinks = {
  shop: [
    { name: "All Products", href: "/shop" },
    { name: "New Arrivals", href: "/shop?new=true" },
    { name: "Deals", href: "/shop?deals=true" },
    { name: "Categories", href: "/shop" },
  ],
  support: [
    { name: "Contact Us", href: "/contact" },
    { name: "Blog", href: "/blog" },
    { name: "Shipping Info", href: "/contact" },
    { name: "Returns", href: "/contact" },
  ],
  company: [
    { name: "About Us", href: "/contact" },
    { name: "Blog", href: "/blog" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Service", href: "#" },
  ],
};

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  return (
    <section aria-labelledby="newsletter-heading" className="max-w-7xl mx-auto px-4 sm:px-6">
      <div className="bg-gray-light rounded-xl px-5 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-green-dark flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-white" aria-hidden="true" />
            </div>
            <div>
              <h2 id="newsletter-heading" className="text-base sm:text-lg font-semibold text-black">
                Subscribe to our newsletter
              </h2>
              <p className="text-sm text-gray-text mt-0.5">
                Get the latest updates on new products and upcoming sales.
              </p>
            </div>
          </div>

          {submitted ? (
            <p className="text-sm font-medium text-green-dark lg:shrink-0" role="status">
              Thanks for subscribing!
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row w-full lg:w-auto gap-2 sm:gap-3"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 sm:min-w-[260px] lg:w-72 px-4 py-2.5 border border-gray-border rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-dark/30 focus:border-green-dark"
              />
              <button
                type="submit"
                className="px-6 py-2.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  return (
    <section aria-label="Why shop with us" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {trustFeatures.map((feature) => (
          <div key={feature.title} className="flex items-center gap-4">
            <div className="w-11 h-11 rounded-full border border-gray-border flex items-center justify-center shrink-0">
              <feature.icon className="w-5 h-5 text-gray-text" strokeWidth={1.5} aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-black">{feature.title}</h3>
              <p className="text-xs text-gray-text mt-0.5">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-white border-t border-gray-border">
      <div className="pt-10 sm:pt-12 pb-6">
        <NewsletterSection />
        <TrustBar />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 border-t border-gray-border">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 sm:col-span-1">
              <Link href="/" className="text-lg font-bold tracking-tight">
                Shopify
              </Link>
              <p className="text-sm text-gray-text leading-relaxed mt-3 max-w-xs">
                Your one-stop destination for fashion, electronics, home decor and more.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Shop</h4>
              <ul className="space-y-2.5">
                {footerLinks.shop.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-gray-text hover:text-black transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Support</h4>
              <ul className="space-y-2.5">
                {footerLinks.support.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-gray-text hover:text-black transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold mb-4">Company</h4>
              <ul className="space-y-2.5">
                {footerLinks.company.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-gray-text hover:text-black transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-border text-center sm:text-left text-sm text-gray-text">
            © {new Date().getFullYear()} Shopify. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

export function FeatureBar() {
  const features = [
    { icon: Truck, title: "Free Shipping", description: "On orders over $50" },
    { icon: RotateCcw, title: "30-Day Returns", description: "Hassle free returns" },
    { icon: Shield, title: "Secure Payment", description: "100% secure checkout" },
    { icon: Headphones, title: "24/7 Support", description: "We're here to help" },
  ];

  return (
    <section aria-label="Store benefits" className="border-y border-gray-border bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {features.map((feature) => (
            <div key={feature.title} className="flex items-center gap-3 sm:gap-4">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-border flex items-center justify-center shrink-0">
                <feature.icon className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={1.5} aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-semibold">{feature.title}</h3>
                <p className="text-[11px] sm:text-xs text-gray-text">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
