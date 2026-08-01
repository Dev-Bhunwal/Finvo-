"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe,
  Monitor,
  Smartphone,
  ArrowLeft,
  ArrowRight,
  Download,
  ShieldCheck,
  Zap,
  RefreshCw,
  Users,
  CreditCard,
  MessageSquare,
  FileText,
  Lock,
  Building2,
  CheckCircle2
} from "lucide-react";
import DeveloperFooter from "@/components/DeveloperFooter";

export default function AboutPage() {
  const ecosystemPillars = [
    {
      title: "Digital Ledger Management",
      desc: "Replaces traditional paper registers (Bahi Khata) with a digital workbook that never gets lost, torn, or misplaced.",
      icon: Users
    },
    {
      title: "Universal Cloud Sync",
      desc: "Enterprise-grade real-time synchronization between Android smartphones, Windows desktop computers, and Web browsers.",
      icon: RefreshCw
    },
    {
      title: "WhatsApp Payment Reminders",
      desc: "Automated friendly debt recovery messages sent directly to customers with 1-tap WhatsApp integration.",
      icon: MessageSquare
    },
    {
      title: "Offline-First Engine",
      desc: "Record customer dues and cash transactions even without internet. Data syncs automatically once reconnected.",
      icon: Zap
    },
    {
      title: "Bank-Grade Encryption",
      desc: "Protected by SSL encryption and Firebase security rules to ensure merchant financial data remains 100% private.",
      icon: Lock
    },
    {
      title: "Financial Statements & Exports",
      desc: "Generate monthly ledger summaries, export PDF statements, and download Excel sheets for accounting and audit.",
      icon: FileText
    }
  ];

  const ecosystemLayers = [
    {
      name: "Finvo Web Ledger",
      role: "Cloud Web Dashboard",
      icon: Globe,
      description: "Full-screen web dashboard designed for big-screen ledger reviews, monthly statement exports, and accountant access.",
      highlights: ["No installation needed", "PWA Web Shortcut", "PDF & Excel export", "Read-only & editor roles"],
      badge: "Browser Layer"
    },
    {
      name: "Finvo Windows Desktop",
      role: "Standalone PC Application",
      icon: Monitor,
      description: "High-performance standalone desktop app built for store counters, featuring offline storage and instant keyboard hotkeys.",
      highlights: ["Offline SQLite database", "Keyboard hotkeys (Ctrl+N, Ctrl+F)", "System tray notifications", "Auto background updates"],
      badge: "Desktop Layer"
    },
    {
      name: "Finvo Android Mobile",
      role: "Pocket Business Ledger",
      icon: Smartphone,
      description: "Mobile companion app for store owners on the move. Record cash entries, call customers directly, and scan receipts.",
      highlights: ["One-tap WhatsApp reminders", "Camera receipt bill scanner", "Direct customer calling", "Bluetooth printer support"],
      badge: "Mobile Layer"
    }
  ];

  const stats = [
    { label: "Active Merchants", val: "45,000+" },
    { label: "Transactions Processed", val: "2.8M+" },
    { label: "Cloud Sync Uptime", val: "99.9%" },
    { label: "Data Security Standard", val: "256-bit SSL" }
  ];

  return (
    <div className="relative min-h-screen bg-[#fafafa]">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />

      {/* NAVBAR */}
      <nav 
        className="sticky top-0 z-40 transition-all duration-300"
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.45)', 
          backdropFilter: 'blur(16px) saturate(180%)', 
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.04)'
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 sm:gap-6 shrink-0">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img src="/logo.png" alt="Finvo Logo" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-contain shrink-0" />
              <span className="font-bold text-lg sm:text-xl tracking-tight text-neutral-900 whitespace-nowrap">Finvo</span>
            </Link>
            <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-400 font-medium">
              <span>/</span>
              <span className="text-neutral-900 font-semibold">About Ecosystem</span>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <Link
              href="/"
              className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors hidden sm:inline-flex items-center gap-2 group"
            >
              <ArrowLeft className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 group-hover:-translate-x-1 transition-all duration-200" strokeWidth={1.75} />
              <span>Home</span>
            </Link>
            <Link
              href="/download"
              className="btn-3d-secondary text-xs sm:text-sm font-semibold px-3 sm:px-4 h-8 sm:h-10 whitespace-nowrap inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <Download className="w-3.5 h-3.5 text-neutral-600" strokeWidth={1.75} />
              <span className="hidden xs:inline">Download</span>
            </Link>
            <Link
              href="/dashboard"
              className="btn-3d-primary text-xs sm:text-sm font-semibold px-3 sm:px-5 h-8 sm:h-10 whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 group shrink-0"
            >
              <span className="sm:hidden">Web Dashboard</span>
              <span className="hidden sm:inline">Open Web Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 text-white text-xs font-semibold mb-6 shadow-md"
          >
            <Building2 className="w-4 h-4 text-neutral-300" strokeWidth={1.75} />
            <span>Finvo SaaS Financial Operating System</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight"
          >
            <span className="animated-black-gray-text">
              About the Finvo Ecosystem
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-500 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            Finvo is built to empower merchants, shopkeepers, and local businesses by digitizing paper registers into a synchronized multi-platform financial ecosystem.
          </motion.p>
        </div>
      </section>

      {/* STATS STRIP */}
      <section className="py-10 bg-white border-y border-neutral-200 mb-20">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s, idx) => (
            <div key={idx}>
              <span className="text-3xl md:text-4xl font-extrabold text-neutral-900 block mb-1">
                {s.val}
              </span>
              <span className="text-xs font-medium uppercase tracking-wider text-neutral-400">
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ECOSYSTEM ARCHITECTURE (3 LAYERS) */}
      <section className="pb-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
            The 3-Layer Finvo Architecture
          </h2>
          <p className="text-neutral-500 text-base leading-relaxed">
            One single account connects your store counter PC, web browser, and mobile smartphone in real-time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {ecosystemLayers.map((layer, idx) => {
            const IconComp = layer.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="bg-white rounded-3xl border border-neutral-200 shadow-xl hover:shadow-2xl transition-all p-8 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <IconComp className="w-9 h-9 text-neutral-900 group-hover:scale-110 transition-transform duration-200 shrink-0" strokeWidth={1.75} />
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 border border-neutral-250">
                      {layer.badge}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-neutral-900 mb-1 tracking-tight">
                    {layer.name}
                  </h3>
                  <span className="text-xs font-semibold text-neutral-400 block mb-4">
                    {layer.role}
                  </span>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                    {layer.description}
                  </p>

                  <div className="space-y-2.5 pt-4 border-t border-neutral-100">
                    {layer.highlights.map((h, hIdx) => (
                      <div key={hIdx} className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" strokeWidth={1.75} />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* CORE PILLARS OF FINVO */}
      <section className="py-24 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
              Core Capabilities of Finvo
            </h2>
            <p className="text-neutral-500 text-base leading-relaxed">
              Designed to solve the daily cash flow, udhar tracking, and customer management challenges of local store owners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {ecosystemPillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <div key={idx} className="p-8 rounded-3xl bg-neutral-50/70 border border-neutral-150 hover:bg-neutral-50 transition-colors group">
                  <PillarIcon className="w-8 h-8 text-neutral-900 mb-6 group-hover:scale-110 transition-transform duration-200" strokeWidth={1.75} />
                  <h4 className="text-lg font-bold text-neutral-900 mb-2">{pillar.title}</h4>
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* BOTTOM CALL TO ACTION BANNER */}
      <section 
        className="py-40 sm:py-56 bg-neutral-950 text-white relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 40%, black 60%, transparent 100%)'
        }}
      >
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold tracking-tight mb-6">
            Ready to Join the Finvo Ecosystem?
          </h2>
          <p className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Download the Finvo application on your Windows PC or Android smartphone, or open the Web Ledger instantly in your browser.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/download"
              className="bg-white text-neutral-950 font-bold px-8 h-14 rounded-2xl inline-flex items-center justify-center hover:bg-neutral-100 transition-colors shadow-xl gap-2 text-sm group"
            >
              <Download className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" strokeWidth={1.75} />
              <span>Download Finvo Apps</span>
            </Link>
            <Link
              href="/dashboard"
              className="border border-neutral-700 text-white font-bold px-8 h-14 rounded-2xl inline-flex items-center justify-center hover:bg-neutral-800 hover:border-neutral-500 transition-all text-sm group"
            >
              <span>Open Web Dashboard</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER WITH DEVELOPER & DARKMATTER BANNER */}
      <DeveloperFooter />
    </div>
  );
}
