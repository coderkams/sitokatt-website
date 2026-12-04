"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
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
              <span>Contact SITOKATT LTD</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              Speak With Our <span className="text-[#DFC270]">Procurement</span>{" "}
              Team
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80">
              Reach out for wholesale pricing, bulk supply contracts, or
              nationwide delivery inquiries across Nigeria.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#F6F8F8] py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-5 lg:col-span-5">
            <Card className="rounded-2xl border border-slate-200 bg-white shadow-xs">
              <CardContent className="space-y-6 p-7">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#093424]/8 text-[#093424]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#093424]">
                      Phone &amp; WhatsApp Sales
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      +234 812 345 6789
                    </p>
                    <a
                      href="https://wa.me/2348123456789"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#093424] underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-600" />
                      Chat directly on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#093424]/8 text-[#093424]">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#093424]">
                      Email Inquiries
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      info@sitokatt.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#093424]/8 text-[#093424]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#093424]">
                      Distribution Hub
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Lagos, Nigeria — Serving all 36 States &amp; FCT
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Card className="rounded-2xl border border-slate-200 bg-white shadow-xs">
              <CardContent className="p-7 sm:p-9">
                {sent ? (
                  <div className="flex flex-col items-center justify-center py-10 text-center">
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#A5F14D]/25 text-[#093424]">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-[#093424]">
                      Message Sent Successfully
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-slate-600">
                      Thank you for contacting SITOKATT LTD. Our team will get
                      back to you shortly.
                    </p>
                    <Button
                      onClick={() => setSent(false)}
                      className="mt-6 rounded-full bg-[#093424] px-6 text-white hover:bg-[#0D4933]"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold text-[#093424]">
                      Send Us a Message
                    </h2>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-name">Full Name</Label>
                        <Input
                          id="contact-name"
                          required
                          placeholder="Dr. Adaora Okafor"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-org">
                          Facility / Organization
                        </Label>
                        <Input
                          id="contact-org"
                          required
                          placeholder="MedCare Diagnostic Centre"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-email">Email</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="orders@hospital.ng"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="contact-phone">Phone Number</Label>
                        <Input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="+234 800 000 0000"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="contact-message">Message</Label>
                      <Textarea
                        id="contact-message"
                        rows={4}
                        required
                        placeholder="Tell us about your consumable needs or delivery schedule..."
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="rounded-full bg-[#D7BA6B] px-7 font-semibold text-[#093424] hover:bg-[#C8A955]"
                    >
                      Send Inquiry
                      <Send className="ml-2 h-4 w-4" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
