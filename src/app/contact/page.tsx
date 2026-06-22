import React from "react";
import Link from "next/link";
import { ArrowLeft, Mail, Phone, MapPin } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Customer Support — Finvo",
  description: "Get in touch with the Finvo support team. Fill out our contact form or contact us via email, phone, or live chat support.",
};

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-neutral-900 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
        <h1 className="text-4xl font-bold tracking-tight text-neutral-900 mb-4">Contact Support</h1>
        <p className="text-neutral-500 mb-12">Have questions about setting up your business account, subscriptions, or database syncing? Our team is here to help.</p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-600 shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-neutral-900 mb-1">Email Support</h4>
                <p className="text-xs text-neutral-500">support@finvo.com</p>
                <p className="text-xs text-neutral-500 mt-0.5">We reply within 24 hours.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-600 shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-neutral-900 mb-1">Merchant Helpline</h4>
                <p className="text-xs text-neutral-500">+91 1800-FINVO-HELP</p>
                <p className="text-xs text-neutral-500 mt-0.5">Mon–Sat, 9 AM to 6 PM IST.</p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-xl bg-neutral-50 border border-neutral-100 flex items-center justify-center text-neutral-600 shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-neutral-900 mb-1">Headquarters</h4>
                <p className="text-xs text-neutral-500">Finvo Software Private Limited</p>
                <p className="text-xs text-neutral-500 mt-0.5">9th Floor, Cyberspace Hub, Hitech City, Hyderabad, India.</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7 bg-[#fafafa] border border-neutral-200/60 p-6 rounded-2xl">
            <h4 className="text-base font-bold text-neutral-900 mb-4">Send a Message</h4>
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-500 block mb-1">Name</label>
                  <input type="text" className="w-full px-3.5 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900" placeholder="Anil Sharma" />
                </div>
                <div>
                  <label className="text-xs font-semibold text-neutral-500 block mb-1">Business Name</label>
                  <input type="text" className="w-full px-3.5 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900" placeholder="Sharma Kirana" />
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-500 block mb-1">Email Address</label>
                <input type="email" className="w-full px-3.5 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900" placeholder="anil@sharmakirana.com" />
              </div>
              <div>
                <label className="text-xs font-semibold text-neutral-500 block mb-1">Message</label>
                <textarea className="w-full h-24 px-3.5 py-2 text-sm bg-white border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 resize-none" placeholder="Write details here..." />
              </div>
              <button type="submit" className="w-full h-10 text-sm font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors">
                Submit Support Request
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
