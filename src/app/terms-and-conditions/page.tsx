import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions — Finvo",
  description: "Review the Terms of Service for using Finvo. Read user responsibilities, billing guidelines, and database ownership details.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-8">Terms of Service</h1>
        
        <div className="prose prose-neutral space-y-6 text-neutral-600">
          <p className="text-xs text-neutral-400">Last updated: June 22, 2026</p>
          <p className="leading-relaxed">
            By installing the Finvo application or accessing the Finvo Web Dashboard, you agree to comply with and be bound by the following Terms of Service.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">1. Use of the Platform</h2>
          <p className="leading-relaxed">
            Finvo provides digital bookkeeping tools. You are solely responsible for the correctness of all transaction records, customer data, and sales/tax ledger records logged on the platform. We are not a bank or licensed credit provider.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">2. Subscriptions & Payments</h2>
          <p className="leading-relaxed">
            Subscribing to the Pro plan grants you full editing privileges on the Web Dashboard and advanced reporting capabilities. Fees are processed securely using Razorpay or Stripe billing channels and are non-refundable except as defined in our Refund Policy.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">3. Database Ownership</h2>
          <p className="leading-relaxed">
            You retain absolute ownership of all customer files, ledger balances, and transaction data logged. Finvo does not claim ownership or sell your business files.
          </p>
        </div>
      </div>
    </div>
  );
}
