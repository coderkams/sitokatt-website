"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, Globe2, ShieldCheck } from "lucide-react";
import { AboutSection } from "@/components/about-section";
import { useQuoteModal } from "@/components/site-shell";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    title: "NAFDAC & ISO Certified",
    description:
      "Every consumable in our catalog meets strict regulatory and sterile quality benchmarks for clinical use.",
    icon: ShieldCheck,
  },
  {
    title: "Nationwide Reach",
    description:
      "Reliable distribution hubs and logistics partners delivering to hospitals across all 36 states and the FCT.",
    icon: Globe2,
  },
  {
    title: "Uncompromising Integrity",
    description:
      "Transparent batch traceability, authentic manufacturer sourcing, and dependable SLA-backed fulfillment.",
    icon: Award,
  },
];

export default function AboutPage() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <>
      {/* Subpage Hero */}
      <section className="hero-grid-bg py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl"
          >
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#246148] bg-[#10412E]/90 px-4 py-1.5 text-xs font-medium text-white/95">
              <CheckCircle2 className="h-4 w-4 text-[#DFC270]" />
              <span>About SITOKATT LTD</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Your Trusted Partner in{" "}
              <span className="text-[#DFC270]">Medical Consumables</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Dedicated to strengthening Nigeria&apos;s healthcare ecosystem with
              consistent, high-grade clinical supplies, transparent pricing, and
              nationwide fulfillment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main About Bento Grid */}
      <AboutSection onRequestQuote={() => openQuoteModal()} />

      {/* Core Values */}
      <section className="bg-[#F6F8F8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl font-bold text-[#093424] sm:text-3xl">
              Why Healthcare Institutions Trust Sitokatt
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Our operations are built around clinical safety, reliable stock
              availability, and responsive account support.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {values.map((val, idx) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                >
                  <Card className="h-full rounded-2xl border border-slate-200/80 bg-white shadow-xs">
                    <CardContent className="p-7">
                      <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#093424]/8 text-[#093424]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-bold text-[#093424]">
                        {val.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {val.description}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
