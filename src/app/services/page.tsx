"use client";

import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ServicesSection } from "@/components/services-section";
import { useQuoteModal } from "@/components/site-shell";
import { Button } from "@/components/ui/button";

const steps = [
  {
    step: "01",
    title: "Submit Your Requisition",
    description:
      "Share your facility's list of required consumables, preferred sizes, and monthly or one-off quantities.",
  },
  {
    step: "02",
    title: "Rapid Proforma & Batch Verification",
    description:
      "Receive a transparent wholesale quotation with confirmed NAFDAC-compliant stock availability within 24 hours.",
  },
  {
    step: "03",
    title: "Secure Packaging & Dispatch",
    description:
      "Orders are picked, sterile-sealed, and dispatched via our nationwide logistics network with tracking.",
  },
  {
    step: "04",
    title: "Scheduled Restock Support",
    description:
      "Set up recurring monthly or quarterly supply schedules so your hospital or lab never runs out of essentials.",
  },
];

export default function ServicesPage() {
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
              <span>Procurement &amp; Supply Chain</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              End-to-End <span className="text-[#DFC270]">Medical Supply</span>{" "}
              Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              From bulk hospital procurement contracts to nationwide logistics
              and batch quality assurance, we keep healthcare facilities
              stocked and compliant.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Services Grid */}
      <ServicesSection onRequestQuote={() => openQuoteModal()} />

      {/* 4-Step Procurement Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-bold text-[#093424] sm:text-3xl">
                How Our Procurement Process Works
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Streamlined ordering built for hospital procurement officers,
                clinic managers, and laboratory directors.
              </p>
            </div>
            <Button
              onClick={() => openQuoteModal()}
              className="w-fit rounded-full bg-[#093424] px-6 text-white hover:bg-[#0E4A34]"
            >
              Start an Order
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="rounded-2xl border border-slate-200 bg-[#F6F8F8] p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#A5F14D] text-sm font-extrabold text-[#093424]">
                  {item.step}
                </div>
                <h3 className="text-base font-bold text-[#093424]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
