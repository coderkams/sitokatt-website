"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Asterisk,
  ClipboardCheck,
  PackageCheck,
  Truck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface ServicesSectionProps {
  onRequestQuote: () => void;
}

const services = [
  {
    title: "Bulk Hospital Procurement",
    description:
      "Scheduled restocking and contract supply for public and private hospitals, ensuring zero stock-outs on critical consumables.",
    icon: PackageCheck,
  },
  {
    title: "Nationwide Cold-Chain & Logistics",
    description:
      "Fast, temperature-aware dispatch from our Lagos hub to clinics, diagnostic centres, and laboratories across all 36 states and the FCT.",
    icon: Truck,
  },
  {
    title: "Quality & Regulatory Assurance",
    description:
      "Every batch is sourced from ISO-certified manufacturers with full NAFDAC compliance, batch traceability, and sterile integrity.",
    icon: ClipboardCheck,
  },
];

export function ServicesSection({ onRequestQuote }: ServicesSectionProps) {
  return (
    <section
      id="our-services"
      className="bg-[#F6F8F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        >
          <div>
            <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#093424] uppercase">
              <Asterisk className="h-3.5 w-3.5 text-[#093424]" />
              <span>OUR SERVICES</span>
            </div>
            <h2 className="text-3xl leading-tight font-bold tracking-tight text-[#093424] sm:text-4xl">
              Reliable Supply and Procurement
            </h2>
          </div>

          <Button
            onClick={onRequestQuote}
            className="w-fit rounded-full bg-[#D7BA6B] px-6 font-semibold text-[#093424] hover:bg-[#C8A955]"
          >
            Partner With Us
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
              >
                <Card className="h-full rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-shadow hover:shadow-lg">
                  <CardContent className="p-7">
                    <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#093424]/8 text-[#093424]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-[#093424]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
