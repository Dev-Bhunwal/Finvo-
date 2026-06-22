import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookies Policy — Finvo",
  description: "Understand how Finvo uses cookies to maintain secure sessions, remember settings, and aggregate performance logs.",
};

export default function CookiesPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-8">Cookies Policy</h1>
        
        <div className="prose prose-neutral space-y-6 text-neutral-600">
          <p className="text-xs text-neutral-400">Last updated: June 22, 2026</p>
          <p className="leading-relaxed">
            Finvo uses basic cookies and browser storage technologies to deliver a premium user experience and keep your sessions secure.
          </p>

          <h2 className="text-lg font-bold text-neutral-900 mt-8 mb-3">1. Why We Use Cookies</h2>
          <p className="leading-relaxed">
            - **Security & Session Authentication**: To verify your login token session and prevent unauthorized access to your billing ledger documents.
            - **Preferences**: To save preferences such as language selection, custom display currencies, and settings parameters.
            - **Performance Analytics**: To inspect app load times and trace errors in real time.
          </p>
        </div>
      </div>
    </div>
  );
}
