import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — Finvo",
  description: "Read the Finvo Privacy Policy to understand how we store, encrypt, and handle your merchant profile, customer ledger registers, and sales records.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-8">Privacy Policy</h1>
        
        <div className="prose prose-neutral space-y-6 text-neutral-600">
          <p className="text-xs text-neutral-400">Last updated: June 22, 2026</p>
          <p className="leading-relaxed">
            At Finvo, your privacy is our primary priority. We design our software specifically to ensure your merchant profiles, customer ledger databases, and transaction history remain completely confidential and secure.
          </p>
          
          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">1. Information We Collect</h2>
          <p className="leading-relaxed">
            - **Account Information**: Your phone number, email address, profile photo, and billing details provided during Google/Phone sign-in.
            - **Business Data**: Business name, type, GST registration number, physical address, and associated metadata.
            - **Ledger Records**: Details of customers (name, phone, address) and individual logs (credit/debit balances, income, expense logs).
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">2. Data Security</h2>
          <p className="leading-relaxed">
            We store your data on secure Google Cloud servers using Firebase Firestore database architectures. All information is encrypted in transit using SSL/TLS and encrypted at rest on database platforms. We enforce server-side Firestore security rules so that only you, as the authenticated user and account owner, can access your files.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">3. Contact Us</h2>
          <p className="leading-relaxed">
            If you have questions about deleting your account or requesting an export of your stored database records, contact us at privacy@finvo.com.
          </p>
        </div>
      </div>
    </div>
  );
}
