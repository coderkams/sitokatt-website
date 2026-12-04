"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SiteFooterProps {
  onRequestQuote: () => void;
}

export function SiteFooter({ onRequestQuote }: SiteFooterProps) {
  return (
    <footer
      style={{ backgroundColor: "#0F5746" }}
      className="bg-[#0F5746] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div
          style={{ backgroundColor: "#136552" }}
          className="mb-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/15 bg-[#136552] p-7 sm:flex-row sm:items-center sm:p-10"
        >
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Ready to restock your medical facility?
            </h3>
            <p className="mt-2 max-w-xl text-sm text-white/75">
              Get fast, competitive wholesale quotes on syringes, gloves, wound
              care, and laboratory consumables delivered nationwide.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button
              onClick={onRequestQuote}
              size="lg"
              className="rounded-full bg-[#D7BA6B] px-6 font-semibold text-[#093424] hover:bg-[#C8A955]"
            >
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <a
              href="https://wa.me/2348123456789"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              <MessageCircle className="h-4 w-4 text-[#A5F14D]" />
              WhatsApp Sales
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="inline-block rounded-xl bg-white p-3">
              <div className="relative h-16 w-60 sm:h-18 sm:w-64">
                <Image
                  src="/images/Logo.png"
                  alt="SITOKATT LTD Logo"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              SITOKATT LTD is your trusted partner in medical consumables,
              supplying certified healthcare essentials across Nigeria.
            </p>
          </div>

          <div className="md:col-span-3">
            <h4 className="mb-4 text-sm font-bold tracking-wider text-[#DFC270] uppercase">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white">
                  Our Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white">
                  Our Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="mb-4 text-sm font-bold tracking-wider text-[#DFC270] uppercase">
              Contact Us
            </h4>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#DFC270]" />
                <a href="mailto:info@sitokatt.com" className="hover:text-white">
                  info@sitokatt.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#A5F14D]" />
                <a href="tel:+2348123456789" className="hover:text-white">
                  +234 812 345 6789
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFC270]" />
                <span>Lagos, Nigeria — Nationwide Distribution</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-white/55 sm:flex sm:items-center sm:justify-between sm:text-left">
          <p>© 2026 SITOKATT LTD. All rights reserved.</p>
          <p className="mt-2 sm:mt-0">
            Your Trusted Partner in Medical Consumables
          </p>
        </div>
      </div>
    </footer>
  );
}
