"use client";

import { createContext, useContext, useState } from "react";
import { Navbar } from "@/components/navbar";
import { SiteFooter } from "@/components/site-footer";
import { QuoteDialog } from "@/components/quote-dialog";

interface QuoteContextValue {
  openQuoteModal: (category?: string) => void;
}

const QuoteContext = createContext<QuoteContextValue>({
  openQuoteModal: () => {},
});

export function useQuoteModal() {
  return useContext(QuoteContext);
}

export function SiteShell({ children }: { children: React.ReactNode }) {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");

  const openQuoteModal = (category = "") => {
    setSelectedCategory(category);
    setQuoteOpen(true);
  };

  return (
    <QuoteContext.Provider value={{ openQuoteModal }}>
      <div className="flex min-h-screen flex-col bg-white">
        <Navbar onRequestQuote={() => openQuoteModal()} />
        <main className="flex-1">{children}</main>
        <SiteFooter onRequestQuote={() => openQuoteModal()} />
        <QuoteDialog
          key={selectedCategory}
          open={quoteOpen}
          onOpenChange={setQuoteOpen}
          defaultCategory={selectedCategory}
        />
      </div>
    </QuoteContext.Provider>
  );
}
