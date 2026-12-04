"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeroSectionProps {
  onRequestQuote: () => void;
}

export function HeroSection({ onRequestQuote }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="hero-grid-bg relative overflow-hidden pt-12 pb-12 text-white lg:pt-16 lg:pb-0"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#A5F14D]/5 blur-3xl" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#D7BA6B]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 lg:pb-16"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#246148] bg-[#10412E]/90 px-4 py-1.5 text-xs font-medium text-white/95 shadow-xs sm:text-sm">
            <CheckCircle2 className="h-4 w-4 text-[#DFC270]" />
            <span>Quality-Assured Medical Supplies</span>
          </div>

          <h1 className="text-3xl leading-[1.08] font-extrabold tracking-tight uppercase sm:text-5xl lg:text-[52px]">
            <span className="text-white">QUALITY </span>
            <span className="text-[#DFC270]">MEDICAL</span>
            <br />
            <span className="text-[#DFC270]">CONSUMABLES</span>
            <br />
            <span className="text-white">FOR HEALTHCARE</span>
            <br />
            <span className="text-white">NATIONWIDE</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
            Providing a comprehensive range of quality medical consumables and
            healthcare essentials to hospitals, clinics, diagnostic centres, and
            laboratories across Nigeria.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button
              onClick={onRequestQuote}
              size="lg"
              className="h-12 rounded-full bg-[#D7BA6B] px-7 text-sm font-semibold text-[#093424] shadow-md transition-all hover:scale-[1.02] hover:bg-[#C8A955]"
            >
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>

            <a
              href="https://wa.me/2348123456789"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-3 rounded-full border border-[#326852] bg-[#0D3C2A]/90 px-5 text-left transition-all hover:border-[#A5F14D]/60 hover:bg-[#114A34]"
            >
              <MessageCircle className="h-5 w-5 shrink-0 text-[#A5F14D]" />
              <span className="flex flex-col leading-tight">
                <span className="text-[11px] text-white/75">
                  Chat on WhatsApp /
                </span>
                <span className="text-xs font-semibold text-white sm:text-sm">
                  +234 812 345 6789
                </span>
              </span>
            </a>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-6 lg:justify-end lg:self-end"
        >
          <div className="relative h-[380px] w-full max-w-[560px] overflow-hidden rounded-t-3xl sm:h-[450px] lg:h-[500px]">
            <Image
              src="/images/hero-doctors.jpg"
              alt="Nigerian doctor and nurse holding medical consumables"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top"
            />
            {/* Soft edge blend into #093424 */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#093424] via-transparent to-transparent opacity-60" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#093424]/70 via-transparent to-[#093424]/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
