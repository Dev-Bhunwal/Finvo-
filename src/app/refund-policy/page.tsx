import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Refund Policy — Finvo",
  description: "Learn about subscription refunds, cancellations, and credit terms for the Finvo Pro plan.",
};

export default function RefundPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-8">Cancellation & Refund Policy</h1>
        
        <div className="prose prose-neutral space-y-6 text-neutral-600">
          <p className="text-xs text-neutral-400">Last updated: June 22, 2026</p>
          <p className="leading-relaxed">
            We want you to be completely satisfied with Finvo Pro. If you decide the platform is not the right fit for your business, here is how billing refunds work.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">1. Subscription Cancellations</h2>
          <p className="leading-relaxed">
            You can cancel your Finvo Pro subscription at any time directly through the Business Settings dashboard. Upon cancellation, your account will remain active at the Pro tier until the end of your current paid billing period.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">2. 7-Day Refund Policy</h2>
          <p className="leading-relaxed">
            We offer a full 7-day refund guarantee for new subscriptions. If you request a cancellation and refund within 7 days of your initial purchase, email support@finvo.com and we will process a full refund to your original payment gateway account (typically credited back in 5-7 business days).
          </p>
        </div>
      </div>
    </div>
  );
}
