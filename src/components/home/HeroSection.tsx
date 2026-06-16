"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "@/lib/data";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  }, []);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = heroSlides[current];

  return (
    <div className="flex-1 relative bg-beige rounded-lg overflow-hidden min-h-[320px] md:min-h-[400px]">
      <div className="absolute inset-0 flex">
        <div className="relative z-10 flex flex-col justify-center px-6 md:px-10 lg:px-14 max-w-lg">
          <span className="text-xs font-semibold tracking-widest text-gray-text mb-3">
            {slide.tag}
          </span>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold leading-tight mb-3 animate-fade-in">
            {slide.title}
          </h1>
          <p className="text-sm md:text-base text-gray-text mb-6 animate-fade-in">
            {slide.subtitle}
          </p>
          <Link
            href={slide.link}
            className="inline-flex items-center gap-2 w-fit px-6 py-2.5 bg-black text-white text-sm font-medium rounded-md hover:bg-gray-800 transition-colors"
          >
            {slide.cta}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="absolute inset-0 md:left-auto md:right-0 md:w-1/2">
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-beige via-beige/80 to-transparent md:from-beige md:via-beige/60" />
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {heroSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={cn(
              "w-2 h-2 rounded-full transition-all",
              i === current ? "bg-black w-6" : "bg-black/30 hover:bg-black/50"
            )}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
