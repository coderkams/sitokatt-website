"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onRequestQuote: () => void;
}

const heroSlides = [
  {
    src: "/images/hero-doctors.jpg",
    alt: "Nigerian doctor and nurse holding medical consumables",
    objectClass: "object-cover object-top",
    eyebrow: "FAST HEALTHCARE SUPPLY",
    title: "It's Easy To Stay Equipped",
    description:
      "SITOKATT provides a reliable, one-stop sourcing experience for hospitals, clinics, and laboratories across Nigeria. Guaranteed quality & timely delivery.",
  },
  {
    src: "/images/about-consultation.jpg",
    alt: "Clinicians reviewing medical consumables supply catalog",
    objectClass: "object-cover object-center",
    eyebrow: "QUALITY-ASSURED MEDICAL SUPPLIES",
    title: "Quality Consumables Nationwide",
    description:
      "Providing sterile syringes, examination gloves, cotton wool, and healthcare essentials to hospitals, clinics, and diagnostic centres across Nigeria.",
  },
];

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const goPrev = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  };

  const goNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const active = heroSlides[currentSlide];

  return (
    <section
      id="home"
      className="bg-white py-4 sm:py-6 lg:py-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-[#073B2D] text-white shadow-xl">
          {/* Organic Curved Emerald-Teal Wave Background */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <path
              d="M470,0 C420,140 530,240 480,380 C440,490 520,560 590,600 L1200,600 L1200,0 Z"
              fill="#126D59"
              opacity="0.72"
            />
            <path
              d="M720,0 C660,180 790,320 710,600 L1200,600 L1200,0 Z"
              fill="#17826B"
              opacity="0.45"
            />
          </svg>

          <div className="relative grid grid-cols-1 items-center gap-6 p-6 sm:p-10 lg:grid-cols-12 lg:gap-8 lg:p-12">
            {/* Left Content */}
            <div className="order-last lg:order-first lg:col-span-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.title}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <motion.p
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.12, ease: "easeOut" }}
                    className="text-xs font-bold tracking-widest text-[#DFC270] uppercase sm:text-sm"
                  >
                    {active.eyebrow}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
                    className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl"
                  >
                    {active.title}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.36, ease: "easeOut" }}
                    className="mt-4 max-w-lg text-sm leading-relaxed text-white/85 sm:text-base"
                  >
                    {active.description}
                  </motion.p>
                </motion.div>
              </AnimatePresence>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.48, ease: "easeOut" }}
                className="mt-7 flex flex-wrap items-center gap-3.5"
              >
                <Link
                  href="/products"
                  className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#073B2D] shadow-md transition-all hover:scale-[1.02] hover:bg-slate-100"
                >
                  Browse Catalog
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>

                <Button
                  onClick={onRequestQuote}
                  className="h-11 rounded-full bg-[#D7BA6B] px-6 text-sm font-semibold text-[#073B2D] shadow-md transition-all hover:bg-[#C8A955]"
                >
                  Request a Quote
                </Button>

                <a
                  href="https://wa.me/2348123456789"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 bg-white/5 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <MessageCircle className="h-4 w-4 text-[#A5F14D]" />
                  <span>WhatsApp</span>
                </a>
              </motion.div>
            </div>

            {/* Right Image Slider (appears first on mobile so it's always visible) */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="order-first lg:order-last lg:col-span-6"
            >
              <div className="relative h-[230px] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0B4D3D] shadow-lg sm:h-[320px] lg:h-[400px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.src}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={active.src}
                      alt={active.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className={active.objectClass}
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Controls */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="absolute top-1/2 left-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#073B2D]/70 text-white backdrop-blur-md transition-colors hover:bg-[#073B2D]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="absolute top-1/2 right-3 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-[#073B2D]/70 text-white backdrop-blur-md transition-colors hover:bg-[#073B2D]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Centered Bottom Pill/Dot Indicators */}
          <div className="relative z-10 flex items-center justify-center gap-2 pb-5">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.src}
                type="button"
                onClick={() => setCurrentSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all ${idx === currentSlide
                  ? "w-7 bg-white"
                  : "w-2 bg-white/40 hover:bg-white/75"
                  }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
