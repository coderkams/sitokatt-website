"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Package } from "lucide-react";
import { ProductsSection } from "@/components/products-section";
import { useQuoteModal } from "@/components/site-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const categories = [
  "All",
  "Syringes & Needles",
  "Gloves & Protection",
  "Cotton Wool & Wound Care",
];

const catalogItems = [
  {
    name: "Auto-Disable & Hypodermic Syringes (2ml, 5ml, 10ml)",
    category: "Syringes & Needles",
    spec: "Sterile, EO-gas sterilized, Luer slip/lock",
    pack: "100 pcs / box",
  },
  {
    name: "IV Cannulas & Butterfly Scalp Vein Sets",
    category: "Syringes & Needles",
    spec: "18G – 24G color-coded wings with injection port",
    pack: "50 pcs / box",
  },
  {
    name: "Powder-Free Nitrile Examination Gloves",
    category: "Gloves & Protection",
    spec: "Textured fingertips, beaded cuff, S / M / L",
    pack: "100 pcs / box",
  },
  {
    name: "Sterile Latex Surgical Gloves",
    category: "Gloves & Protection",
    spec: "Anatomically shaped, micro-rough grip, 6.5 – 8.5",
    pack: "50 pairs / box",
  },
  {
    name: "3-Ply Surgical Face Masks & KN95 Respirators",
    category: "Gloves & Protection",
    spec: "BFE ≥ 98%, soft ear-loops, adjustable nose bar",
    pack: "50 pcs / box",
  },
  {
    name: "Absorbent Hospital Cotton Wool Rolls",
    category: "Cotton Wool & Wound Care",
    spec: "100% pure bleached medical cotton, 100g / 500g",
    pack: "Carton of 24 / 48",
  },
  {
    name: "Sterile Gauze Swabs & Crepe Bandages",
    category: "Cotton Wool & Wound Care",
    spec: "High absorbency 8-ply / 12-ply, BP grade",
    pack: "100 swabs / pack",
  },
  {
    name: "Surgical Adhesive Plaster & Wound Dressings",
    category: "Cotton Wool & Wound Care",
    spec: "Hypoallergenic zinc-oxide & non-woven breathable",
    pack: "12 rolls / box",
  },
];

export default function ProductsPage() {
  const { openQuoteModal } = useQuoteModal();
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? catalogItems
      : catalogItems.filter((item) => item.category === activeCategory);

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
              <span>Medical Consumables Catalog</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Certified <span className="text-[#DFC270]">Healthcare</span>{" "}
              Consumables
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Browse our core medical consumable categories and request wholesale
              pricing for hospitals, clinics, diagnostic centres, and
              pharmacies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured 3 Cards */}
      <ProductsSection onSelectCategory={(cat) => setActiveCategory(cat)} />

      {/* Filterable Product Catalog */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-[#093424] sm:text-3xl">
                Product Lineup
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Select a category or click any item to request a wholesale quote.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    activeCategory === cat
                      ? "bg-[#093424] text-white"
                      : "bg-slate-100 text-[#093424] hover:bg-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
              >
                <Card className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white shadow-xs transition-shadow hover:shadow-md">
                  <CardContent className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <Badge
                          variant="secondary"
                          className="rounded-full bg-[#093424]/8 text-[#093424]"
                        >
                          {item.category}
                        </Badge>
                        <Package className="h-4 w-4 text-slate-400" />
                      </div>
                      <h3 className="text-base font-bold text-[#093424]">
                        {item.name}
                      </h3>
                      <p className="mt-2 text-sm text-slate-600">{item.spec}</p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                      <span className="text-xs font-medium text-slate-500">
                        {item.pack}
                      </span>
                      <Button
                        size="sm"
                        onClick={() => openQuoteModal(item.name)}
                        className="rounded-full bg-[#D7BA6B] text-xs font-semibold text-[#093424] hover:bg-[#C8A955]"
                      >
                        Request Quote
                        <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
