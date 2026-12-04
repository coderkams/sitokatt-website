"use client";

import { HeroSection } from "@/components/hero-section";
import { ProductsSection } from "@/components/products-section";
import { TrendingSuppliesSection } from "@/components/trending-supplies-section";
import { AboutSection } from "@/components/about-section";
import { ServicesSection } from "@/components/services-section";
import { useQuoteModal } from "@/components/site-shell";

export default function HomePage() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <>
      <HeroSection onRequestQuote={() => openQuoteModal()} />
      <ProductsSection onSelectCategory={(cat) => openQuoteModal(cat)} />
      <TrendingSuppliesSection onRequestQuote={(item) => openQuoteModal(item)} />
      <AboutSection onRequestQuote={() => openQuoteModal()} />
      <ServicesSection onRequestQuote={() => openQuoteModal()} />
    </>
  );
}
