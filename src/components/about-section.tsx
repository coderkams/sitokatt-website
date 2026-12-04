"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Asterisk,
  ShieldCheck,
  Star,
  Truck,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface AboutSectionProps {
  onRequestQuote: () => void;
}

export function AboutSection({ onRequestQuote }: AboutSectionProps) {
  return (
    <section id="about-us" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-10 max-w-2xl"
        >
          <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#093424] uppercase">
            <Asterisk className="h-3.5 w-3.5 text-[#093424]" />
            <span>ABOUT US</span>
          </div>
          <h2 className="text-3xl leading-tight font-bold tracking-tight text-[#093424] sm:text-4xl">
            Comprehensive medical supply solutions for hospitals &amp; clinics
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            We deliver dependable medical procurement solutions that help
            hospitals, clinics, and diagnostic centres maintain uninterrupted
            stock, clinical safety, and operational efficiency.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Large Photo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6"
          >
            <div className="group relative h-[320px] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-sm sm:h-[380px] lg:h-full lg:min-h-[380px]">
              <Image
                src="/images/about-consultation.jpg"
                alt="Doctors reviewing medical consumables catalog in hospital corridor"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          </motion.div>

          {/* Right Bento Cards */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-6">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* 10K+ Lime Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                whileHover={{ y: -3 }}
              >
                <Card className="h-full rounded-2xl border-0 bg-[#A5F14D] text-[#093424] shadow-xs">
                  <CardContent className="flex h-full flex-col justify-center p-6">
                    <div className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                      10K+
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[#093424]/85">
                      Sectors &amp; Clients Served
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Nationwide Coverage Card */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                whileHover={{ y: -3 }}
              >
                <Card className="h-full rounded-2xl border-0 bg-[#093424] text-white shadow-xs">
                  <CardContent className="flex h-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#124A34] text-[#A5F14D]">
                        <Truck className="h-5 w-5" />
                      </span>
                      <ShieldCheck className="h-5 w-5 text-[#DFC270]" />
                    </div>
                    <div className="mt-4">
                      <div className="text-xl font-bold text-white">
                        36 States + FCT
                      </div>
                      <div className="mt-0.5 text-xs text-white/75">
                        Verified Nationwide Logistics
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* 4.9/5.0 Quality Rating */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.18 }}
                whileHover={{ y: -3 }}
              >
                <Card className="h-full rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <CardContent className="p-6">
                    <div className="mb-2 flex items-center gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber-400 text-amber-400"
                        />
                      ))}
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-[#093424]">
                        4.9
                      </span>
                      <span className="text-sm font-medium text-slate-500">
                        /5.0
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-slate-600">
                      Quality Rating
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Specialties */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.24 }}
                whileHover={{ y: -3 }}
              >
                <Card className="h-full rounded-2xl border border-slate-200 bg-white shadow-xs">
                  <CardContent className="p-6">
                    <div className="mb-3 text-sm font-bold text-[#093424]">
                      Specialties
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge
                        variant="secondary"
                        className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-[#093424] hover:bg-slate-200"
                      >
                        Hospital Supply
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-[#093424] hover:bg-slate-200"
                      >
                        Diagnostics &amp; Lab
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Bottom CTA + Director row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="flex flex-wrap items-center justify-between gap-4 pt-1"
            >
              <Button
                onClick={onRequestQuote}
                size="lg"
                className="h-12 rounded-full bg-[#093424] px-6 text-sm font-semibold text-white hover:bg-[#0E4A34]"
              >
                Read Our Story
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#093424]/10 text-[#093424]">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-bold text-[#093424]">
                    Managing Director
                  </div>
                  <div className="text-xs text-slate-500">SITOKATT LTD</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
