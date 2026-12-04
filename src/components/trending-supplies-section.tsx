"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bandage,
  Droplets,
  FlaskConical,
  Hand,
  Package,
  ShieldPlus,
  ShoppingBag,
  Sparkles,
  Star,
  Syringe,
  TestTube,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface TrendingSuppliesSectionProps {
  onRequestQuote: (itemName: string) => void;
}

type FilterTab = "Popular" | "New Arrivals" | "Surgical" | "Diagnostics";

const filterTabs: FilterTab[] = [
  "Popular",
  "New Arrivals",
  "Surgical",
  "Diagnostics",
];

const supplyItems = [
  {
    name: "Disposable Syringes (2ml, 5ml)",
    category: "Syringes",
    tab: ["Popular", "Surgical"] as FilterTab[],
    spec: "2ml – 50ml",
    icon: Syringe,
    badge: null,
    saleBadge: null,
  },
  {
    name: "Hypodermic Needles",
    category: "Needles",
    tab: ["Popular", "New Arrivals", "Surgical"] as FilterTab[],
    spec: "Available in 18G – 27G",
    icon: Syringe,
    badge: { text: "30%", color: "bg-[#0F5746] text-white" },
    saleBadge: null,
  },
  {
    name: "Sterile Surgical Gloves",
    category: "Protection",
    tab: ["Popular", "Surgical"] as FilterTab[],
    spec: "Sizes 6.5 – 8.5",
    icon: Hand,
    badge: { text: "30%", color: "bg-[#0F5746] text-white" },
    saleBadge: null,
  },
  {
    name: "Absorbent Cotton Wool",
    category: "Cotton Wool",
    tab: ["Popular", "New Arrivals"] as FilterTab[],
    spec: "100g – 500g Rolls",
    icon: Bandage,
    badge: null,
    saleBadge: null,
  },
  {
    name: "IV Giving Sets",
    category: "Infusion Sets",
    tab: ["Popular", "New Arrivals", "Surgical"] as FilterTab[],
    spec: "Sterile Vented",
    icon: Droplets,
    badge: null,
    saleBadge: null,
  },
  {
    name: "Foley Catheters",
    category: "Urology",
    tab: ["Popular", "Surgical"] as FilterTab[],
    spec: "2-Way Silicone",
    icon: ShieldPlus,
    badge: { text: "20%", color: "bg-[#0F5746] text-white" },
    saleBadge: { text: "Sale", color: "bg-[#D7BA6B] text-[#093424]" },
  },
  {
    name: "Urine Drainage Bags",
    category: "Drainage",
    tab: ["Popular", "New Arrivals"] as FilterTab[],
    spec: "2000ml Capacity",
    icon: Package,
    badge: { text: "-20%", color: "bg-rose-600 text-white" },
    saleBadge: null,
  },
  {
    name: "Lab Specimen Containers",
    category: "Diagnostics",
    tab: ["Popular", "Diagnostics"] as FilterTab[],
    spec: "30ml – 60ml Sterile",
    icon: FlaskConical,
    badge: null,
    saleBadge: null,
  },
];

const institutionalFavorites = [
  {
    name: "Specimen Tubes",
    category: "Diagnostics",
    icon: TestTube,
    accent: "bg-rose-50 text-rose-600",
  },
  {
    name: "Crepe Bandages",
    category: "Wound Care",
    icon: Bandage,
    accent: "bg-amber-50 text-amber-700",
  },
  {
    name: "Alcohol Swabs",
    category: "Antiseptics",
    icon: Sparkles,
    accent: "bg-emerald-50 text-[#0F5746]",
  },
  {
    name: "Surgical Blades",
    category: "Surgical",
    icon: ShieldPlus,
    accent: "bg-sky-50 text-sky-700",
  },
];

export function TrendingSuppliesSection({
  onRequestQuote,
}: TrendingSuppliesSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("Popular");

  const visibleItems = supplyItems.filter((item) =>
    item.tab.includes(activeTab)
  );

  return (
    <section className="bg-[#F6F8F8] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 9 Columns: Trending Supplies */}
          <div className="lg:col-span-9">
            {/* Header & Tabs */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <h2 className="text-2xl font-bold tracking-tight text-[#093424] sm:text-3xl">
                Trending Supplies
              </h2>

              <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 shadow-xs">
                {filterTabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                      activeTab === tab
                        ? "bg-slate-100 text-[#093424]"
                        : "text-slate-500 hover:text-[#093424]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* 4-Column Product Grid */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {visibleItems.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    whileHover={{ y: -4 }}
                  >
                    <Card className="group relative flex h-full flex-col justify-between rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-shadow hover:shadow-md">
                      <CardContent className="flex h-full flex-col justify-between p-4">
                        <div>
                          {/* Top Badges */}
                          <div className="relative mb-3 flex h-32 items-center justify-center rounded-xl bg-[#F7F9F9]">
                            {item.badge && (
                              <Badge
                                className={`absolute top-2 right-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${item.badge.color}`}
                              >
                                {item.badge.text}
                              </Badge>
                            )}
                            {item.saleBadge && (
                              <Badge
                                className={`absolute top-2 left-2 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${item.saleBadge.color}`}
                              >
                                {item.saleBadge.text}
                              </Badge>
                            )}
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#0F5746] shadow-xs transition-transform duration-300 group-hover:scale-110">
                              <Icon className="h-8 w-8 stroke-[1.6]" />
                            </div>
                          </div>

                          <p className="text-[11px] font-medium text-slate-500">
                            {item.category}
                          </p>
                          <h3 className="mt-0.5 line-clamp-2 text-sm font-bold text-[#093424]">
                            {item.name}
                          </h3>
                        </div>

                        <div className="mt-4">
                          <div className="flex items-center gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onRequestQuote(item.name)}
                              className="h-8 flex-1 rounded-lg border-slate-200 bg-slate-50 text-xs font-semibold text-[#093424] hover:bg-slate-100"
                            >
                              Request Quote
                            </Button>
                            <button
                              type="button"
                              onClick={() => onRequestQuote(item.name)}
                              aria-label={`Request quote for ${item.name}`}
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#D7BA6B] text-[#093424] transition-colors hover:bg-[#C8A955]"
                            >
                              <ShoppingBag className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-2.5 flex items-center justify-between gap-1">
                            <div className="flex items-center gap-0.5 text-amber-400">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-3 w-3 fill-amber-400 text-amber-400"
                                />
                              ))}
                            </div>
                            <span className="truncate text-[10px] font-medium text-slate-500">
                              {item.spec}
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right 3 Columns: Institutional Favorites & Bulk Promo */}
          <div className="flex flex-col gap-5 lg:col-span-3">
            {/* Institutional Favorites */}
            <Card className="rounded-2xl border border-slate-200/80 bg-white shadow-xs">
              <CardContent className="p-5">
                <h3 className="text-base font-bold text-[#093424]">
                  Institutional Favorites
                </h3>
                <p className="text-xs text-slate-500">
                  Top Hospital &amp; Lab Picks
                </p>

                <div className="mt-4 space-y-3">
                  {institutionalFavorites.map((fav) => {
                    const FavIcon = fav.icon;
                    return (
                      <button
                        key={fav.name}
                        type="button"
                        onClick={() => onRequestQuote(fav.name)}
                        className="flex w-full items-center gap-3 rounded-xl border border-slate-100 p-2.5 text-left transition-colors hover:border-[#0F5746]/25 hover:bg-slate-50"
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${fav.accent}`}
                        >
                          <FavIcon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-slate-500">
                            {fav.category}
                          </p>
                          <p className="truncate text-sm font-bold text-[#093424]">
                            {fav.name}
                          </p>
                          <div className="mt-0.5 flex items-center gap-0.5 text-amber-400">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className="h-2.5 w-2.5 fill-amber-400 text-amber-400"
                              />
                            ))}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Bulk Procurement Promo Card */}
            <Card
              style={{ backgroundColor: "#D7BA6B" }}
              className="flex-1 rounded-2xl border-0 bg-gradient-to-br from-[#DFC270] to-[#C8A651] text-[#093424] shadow-sm"
            >
              <CardContent className="flex h-full flex-col justify-between p-6">
                <div>
                  <Badge className="mb-3 rounded-full bg-[#093424] text-[10px] font-semibold text-white">
                    Hospital Specials
                  </Badge>
                  <h3 className="text-lg leading-snug font-extrabold text-[#093424]">
                    Foley Catheters &amp; Drainage Bags
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#093424]/80">
                    Bulk Procurement Orders / Wholesale Carton Pricing
                  </p>
                </div>

                <Button
                  onClick={() =>
                    onRequestQuote("Foley Catheters & Drainage Bags (Bulk)")
                  }
                  className="mt-6 w-full rounded-full bg-[#093424] text-xs font-semibold text-white hover:bg-[#0F5746]"
                >
                  Order Bulk Supply
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
