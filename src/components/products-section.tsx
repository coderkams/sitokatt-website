"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Asterisk,
  BriefcaseMedical,
  Hand,
  Syringe,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface ProductsSectionProps {
  onSelectCategory: (category: string) => void;
}

const products = [
  {
    title: "Syringes & Needles",
    description:
      "Sterile, single-use hypodermic syringes, IV cannulas, and precision safety needles engineered for clinical accuracy and patient comfort.",
    icon: Syringe,
    variant: "light" as const,
  },
  {
    title: "Gloves & Protection",
    description:
      "Powder-free latex and nitrile examination gloves, sterile surgical gloves, face masks, and PPE for dependable barrier protection.",
    icon: Hand,
    variant: "gradient" as const,
  },
  {
    title: "Cotton Wool & Wound Care",
    description:
      "High-absorbency medical cotton wool, sterile gauze swabs, crepe bandages, and surgical dressings for optimal wound management.",
    icon: BriefcaseMedical,
    variant: "dark" as const,
  },
];

export function ProductsSection({ onSelectCategory }: ProductsSectionProps) {
  return (
    <section
      id="our-products"
      className="bg-[#F6F8F8] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Split */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mb-12 grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#093424] uppercase">
              <Asterisk className="h-3.5 w-3.5 text-[#093424]" />
              <span>OUR PRODUCTS</span>
            </div>
            <h2 className="text-3xl leading-tight font-bold tracking-tight text-[#093424] sm:text-4xl">
              Essential medical consumables
              <br className="hidden sm:inline" /> for healthcare success
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Explore NAFDAC-compliant, sterile, and hospital-grade consumables
              that improve clinical workflows, maintain safety standards, and
              support uninterrupted patient care.
            </p>
          </div>
        </motion.div>

        {/* 3 Product Cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {products.map((product, index) => {
            const Icon = product.icon;

            const cardClasses =
              product.variant === "light"
                ? "border border-slate-200/90 bg-white text-[#093424]"
                : product.variant === "gradient"
                  ? "border-0 bg-gradient-to-br from-[#DCF083] via-[#D8DA75] to-[#D2B967] text-[#093424]"
                  : "border-0 bg-[#093424] text-white";

            const descClasses =
              product.variant === "dark"
                ? "text-white/80"
                : "text-[#093424]/75";

            const iconClasses =
              product.variant === "dark"
                ? "text-[#DFC270]"
                : "text-[#093424]";

            return (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <Card
                  onClick={() => onSelectCategory(product.title)}
                  className={`group h-full cursor-pointer rounded-2xl shadow-sm transition-shadow hover:shadow-xl ${cardClasses}`}
                >
                  <CardContent className="flex h-full flex-col justify-between p-7 sm:p-8">
                    <div>
                      <div className="mb-8 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-current/5">
                        <Icon className={`h-8 w-8 stroke-[1.6] ${iconClasses}`} />
                      </div>
                      <h3 className="text-xl font-bold tracking-tight">
                        {product.title}
                      </h3>
                      <p className={`mt-3 text-sm leading-relaxed ${descClasses}`}>
                        {product.description}
                      </p>
                    </div>

                    <div className="mt-8 inline-flex items-center gap-2 text-sm font-semibold">
                      <span>Explore More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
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
