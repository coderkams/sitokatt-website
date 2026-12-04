"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface QuoteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultCategory?: string;
}

export function QuoteDialog({
  open,
  onOpenChange,
  defaultCategory = "",
}: QuoteDialogProps) {
  const [submitted, setSubmitted] = useState(false);
  const [facility, setFacility] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      setTimeout(() => setSubmitted(false), 200);
    }
    onOpenChange(nextOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="sm:max-w-[480px] border-[#093424]/15 bg-white">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#A5F14D]/25 text-[#093424]">
              <CheckCircle2 className="h-8 w-8 text-[#093424]" />
            </div>
            <DialogTitle className="text-xl font-bold text-[#093424]">
              Quote Request Received
            </DialogTitle>
            <DialogDescription className="mt-2 max-w-sm text-sm text-slate-600">
              Thank you{facility ? `, ${facility}` : ""}. Our procurement team
              will review your requirements and respond within 24 hours.
            </DialogDescription>
            <Button
              onClick={() => handleOpenChange(false)}
              className="mt-6 rounded-full bg-[#093424] px-6 text-white hover:bg-[#0D4933]"
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-[#093424]">
                Request a Procurement Quote
              </DialogTitle>
              <DialogDescription className="text-slate-600">
                Tell us what consumables your facility needs and we will prepare
                a tailored supply quotation.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-2 space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="facility" className="text-[#093424]">
                  Hospital / Clinic / Organization
                </Label>
                <Input
                  id="facility"
                  required
                  placeholder="e.g. St. Nicholas Medical Centre"
                  value={facility}
                  onChange={(e) => setFacility(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="email" className="text-[#093424]">
                    Work Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    placeholder="procurement@clinic.ng"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-[#093424]">
                    Phone / WhatsApp
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+234 812 345 6789"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="category" className="text-[#093424]">
                  Product Category
                </Label>
                <Input
                  id="category"
                  defaultValue={defaultCategory}
                  placeholder="Syringes & Needles, Gloves & PPE, Wound Care..."
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="notes" className="text-[#093424]">
                  Quantities & Delivery Location
                </Label>
                <Textarea
                  id="notes"
                  rows={3}
                  required
                  placeholder="Specify item quantities, sizes, and state/city for delivery..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleOpenChange(false)}
                  className="rounded-full"
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="rounded-full bg-[#D7BA6B] px-6 font-semibold text-[#093424] hover:bg-[#C8A955]"
                >
                  Submit Request
                  <Send className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
