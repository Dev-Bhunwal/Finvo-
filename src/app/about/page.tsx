import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Finvo SaaS Ledger",
  description: "Learn about the mission behind Finvo, our team, and how we are digitizing business finance for millions of local retail stores globally.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-8">About Finvo</h1>
        
        <div className="prose prose-neutral space-y-6 text-neutral-600">
          <p className="text-lg text-neutral-800 leading-relaxed font-medium">
            Finvo was built with a simple goal: to make business bookkeeping accessible, secure, and stress-free for merchants, local shop owners, and freelancers.
          </p>
          <p className="leading-relaxed">
            Traditionally, millions of micro-merchants globally record credits, debits, income, and expenses using physical paper registers, locally known in India as "Udhar Khata" or "Bahi Khata". While simple, these registers are vulnerable to theft, fire, damage, and lack of searchability. Recalculating balances takes hours and sending friendly payment reminders is manual and time-consuming.
          </p>
          <p className="leading-relaxed">
            Finvo replaces traditional ledger diaries with a premium, synced digital workbook. By providing instant real-time data sync, secure cloud protection, and automated payment reminders via WhatsApp, we enable owners to focus on what matters most: growing their business.
          </p>
          
          <h2 className="text-xl font-bold text-neutral-900 mt-10 mb-4">Our Vision</h2>
          <p className="leading-relaxed">
            To build the most intuitive, beautiful, and secure financial operating system for local businesses, local stores, retail outlets, and service providers. Whether on a smartphone or desktop browser, Finvo provides premium capabilities without bloated interfaces.
          </p>
        </div>
      </div>
    </div>
  );
}
