"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

function getTimeRemaining() {
  const now = new Date();
  const endOfDay = new Date();
  endOfDay.setHours(23, 59, 59, 999);
  const diff = endOfDay.getTime() - now.getTime();
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);
  return { hours, mins, secs };
}

function CountdownUnit({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col items-center bg-white/70 rounded-lg px-3 py-2 sm:px-4 sm:py-2.5 min-w-[72px] sm:min-w-[80px]">
      <span className="text-xl sm:text-2xl font-bold tabular-nums">{value}</span>
      <span className="text-[10px] sm:text-xs text-gray-text mt-0.5">{label}</span>
    </div>
  );
}

export function DealOfDay() {
  const [time, setTime] = useState(getTimeRemaining());

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeRemaining()), 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section aria-labelledby="deal-heading" className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="relative bg-beige rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row items-stretch min-h-[280px] sm:min-h-[320px]">
          <div className="flex-1 p-6 sm:p-8 md:p-10 lg:p-12 z-10 flex flex-col justify-center">
            <span className="text-[11px] sm:text-xs font-semibold tracking-widest text-green-dark mb-2 sm:mb-3">
              DEAL OF THE DAY
            </span>
            <h2 id="deal-heading" className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 leading-tight">
              Special Deals Up to 50% Off
            </h2>
            <div className="flex items-center gap-2 sm:gap-3 mb-5 sm:mb-6" role="timer" aria-live="polite">
              <CountdownUnit value={pad(time.hours)} label="Hours" />
              <span className="text-lg font-bold text-gray-text">:</span>
              <CountdownUnit value={pad(time.mins)} label="Mins" />
              <span className="text-lg font-bold text-gray-text">:</span>
              <CountdownUnit value={pad(time.secs)} label="Secs" />
            </div>
            <Link
              href="/shop?deals=true"
              className="inline-flex items-center justify-center gap-2 w-fit px-6 py-2.5 bg-black text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors"
            >
              Shop Now
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="relative w-full md:w-[45%] lg:w-[42%] min-h-[200px] md:min-h-0">
            <Image
              src="https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&h=400&fit=crop"
              alt="Mid-century modern green armchair - deal of the day"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 42vw"
            />
          </div>

          <div
            className="absolute right-4 sm:right-6 md:right-8 top-1/2 -translate-y-1/2 hidden sm:flex w-24 h-24 md:w-28 md:h-28 bg-green-dark text-white rounded-full flex-col items-center justify-center shadow-lg z-20"
            aria-hidden="true"
          >
            <span className="text-[10px] md:text-xs font-medium">Up to</span>
            <span className="text-xl md:text-2xl font-bold leading-none">50%</span>
            <span className="text-[10px] md:text-xs font-medium">Off</span>
          </div>
        </div>
      </div>
    </section>
  );
}
