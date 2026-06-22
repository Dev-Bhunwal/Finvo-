import React from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Key, AlertCircle, ShoppingBag } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merchant Help Center & Guides — Finvo",
  description: "Browse guides, search answers, and learn how to manage customers, record credit/debit, and export reports in Finvo.",
};

export default function HelpCenterPage() {
  const topics = [
    {
      title: "Account & Login Setup",
      desc: "Troubleshoot standard Google Authentication, phone OTP verifications, and linking with Android App.",
      icon: Key
    },
    {
      title: "Ledger Entries & Udhar",
      desc: "Learn to record Credit (gives) and Debit (receives), add customer details, and request due payments.",
      icon: BookOpen
    },
    {
      title: "Billing & Subscriptions",
      desc: "Upgrade to Pro via Razorpay, update GST invoices, check billing status, and cancellation rules.",
      icon: ShoppingBag
    },
    {
      title: "Offline Syncing & Storage",
      desc: "Understand local storage queue, backup configurations, and recovering logs on phone upgrade.",
      icon: AlertCircle
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-4">How can we help?</h1>
          <p className="text-neutral-500">Search guides, tutorials, and support articles for managing shop accounts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {topics.map((t, idx) => {
            const Icon = t.icon;
            return (
              <div key={idx} className="border border-neutral-100 p-6 rounded-2xl bg-[#fafafa] hover:bg-white hover:border-neutral-300 hover:shadow-md transition-all">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 text-white flex items-center justify-center mb-5 shadow-sm">
                  <Icon className="w-5.5 h-5.5" />
                </div>
                <h3 className="text-base font-bold text-neutral-900 mb-2">{t.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed">{t.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="border border-neutral-200 rounded-2xl p-6 bg-neutral-50 text-center">
          <h4 className="text-sm font-bold text-neutral-800 mb-2">Still need support?</h4>
          <p className="text-xs text-neutral-500 mb-4">If you didn't find answers, contact our merchant support chat directly.</p>
          <Link href="/contact" className="px-6 h-9 bg-neutral-900 text-white text-xs font-semibold rounded-full inline-flex items-center justify-center hover:bg-neutral-800 transition-colors">
            Contact Support Team
          </Link>
        </div>
      </div>
    </div>
  );
}
