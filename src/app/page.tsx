"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Smartphone, 
  Layers, 
  RefreshCw, 
  Lock, 
  Check, 
  HelpCircle, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  CreditCard, 
  MessageSquare, 
  FileText, 
  ShieldCheck, 
  Activity, 
  ChevronDown,
  Sparkles,
  Download,
  AlertCircle
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import DeveloperFooter from "@/components/DeveloperFooter";
import LogoRevealOverlay from "@/components/LogoRevealOverlay";

export default function LandingPage() {
  const { user } = useAuth();
  const [activeShowcaseTab, setActiveShowcaseTab] = useState("dashboard");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [stats, setStats] = useState({
    businesses: 150,
    transactions: 50000,
    users: 500,
    accounts: 2500
  });

  // Small effect to count stats upwards slightly for a live feel
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        businesses: prev.businesses + Math.floor(Math.random() * 2),
        transactions: prev.transactions + Math.floor(Math.random() * 3),
        users: prev.users + Math.floor(Math.random() * 2),
        accounts: prev.accounts + Math.floor(Math.random() * 2)
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const showcaseScreens = [
    { id: "dashboard", label: "Dashboard" },
    { id: "ledger", label: "Customer Ledger" },
    { id: "income", label: "Income Tracker" },
    { id: "expense", label: "Expense Tracker" },
    { id: "reports", label: "Reports" },
    { id: "settings", label: "Settings" }
  ];

  const features = [
    {
      title: "Customer Ledger Management",
      desc: "Maintain precise records for every customer. Replace paper registers with a digital ledger that never gets lost.",
      icon: Users,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Borrow Tracking",
      desc: "Record pending dues and credits instantly. Balance fields auto-update in real time with every entry.",
      icon: CreditCard,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Income Tracking",
      desc: "Log daily sales and other direct earnings. Categorize transactions to see what generates the most revenue.",
      icon: TrendingUp,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Expense Tracking",
      desc: "Keep a tab on rent, supplies, bills, and miscellaneous expenses. Identify channels draining cash flow.",
      icon: TrendingDown,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Cloud Sync",
      desc: "Data syncs instantly across devices. Work on your mobile phone or desktop website simultaneously.",
      icon: RefreshCw,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "WhatsApp Payment Reminders",
      desc: "Send friendly debt collection requests with pre-filled payment details directly through WhatsApp.",
      icon: MessageSquare,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Business Reports",
      desc: "Generate monthly and weekly statement cards. Export summaries to review with partners or accountants.",
      icon: FileText,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Multi Device Access",
      desc: "Log in with the same account across smartphones, tablets, and laptops. Keep your team on the same page.",
      icon: Smartphone,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Analytics Dashboard",
      desc: "Understand cash flow trends, credit ratios, and customer retention at a glance with clean visual aids.",
      icon: Activity,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    },
    {
      title: "Secure Backup",
      desc: "Protected by Firebase security protocols and auto-backups. Rest assured that files are safe from hardware loss.",
      icon: Lock,
      color: "bg-neutral-100 text-neutral-900 border border-neutral-200/80"
    }
  ];

  const faqs = [
    {
      q: "How secure is Finvo?",
      a: "Finvo is built using enterprise-grade Firebase security. Your data is encrypted in transit and at rest, sandboxed so that only authorized users under your credentials can access business data, and automatically backed up to safe cloud servers."
    },
    {
      q: "Can I use Finvo on multiple devices?",
      a: "Yes, absolutely! Log in with the same Google or Phone authentication on your Android App, iOS App, or Web Dashboard. Any entry added on one device updates everywhere instantly via our real-time synchronization listeners."
    },
    {
      q: "Can I access data from the website?",
      a: "Yes. The Web Dashboard gives you full access. Free plan accounts have read-only access (perfect for checking balances on a big screen or exporting summaries). Pro plan users can add, edit, or delete transactions directly from the web browser."
    },
    {
      q: "How does cloud sync work?",
      a: "Whenever you record an entry, it is uploaded to our firestore database. If you lose internet access, the Android App saves entries locally and syncs them automatically to the cloud once you get back online."
    },
    {
      q: "What happens if I change my phone?",
      a: "Since all records are secured in the cloud, you will never lose data. Simply install Finvo on your new device, log in with the same Google account or Phone number, and all your customers, businesses, and ledgers will load instantly."
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#fafafa]">
      {/* Interactive Logo Reveal Overlay Splash */}
      <LogoRevealOverlay />

      {/* Dynamic Grid Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />

      {/* ---------------- SECTION 11: HEADER (NAVBAR) ---------------- */}
      <nav 
        className="sticky top-0 z-50 transition-all duration-300"
        style={{ 
          backgroundColor: 'rgba(255, 255, 255, 0.45)', 
          backdropFilter: 'blur(16px) saturate(180%)', 
          WebkitBackdropFilter: 'blur(16px) saturate(180%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.04)'
        }}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 sm:gap-8 shrink-0">
            <Link href="/" className="flex items-center gap-2 shrink-0">
              <img src="/logo.png" alt="Finvo Logo" className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg object-contain shrink-0" />
              <span className="font-bold text-lg sm:text-xl tracking-tight text-neutral-900 whitespace-nowrap">Finvo</span>
            </Link>
            <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-neutral-600">
              <a href="#features" className="hover:text-neutral-900 transition-colors">Features</a>
              <Link href="/about" className="hover:text-neutral-900 transition-colors">About Ecosystem</Link>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <Link 
              href="/login" 
              className="text-xs sm:text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors whitespace-nowrap shrink-0 px-1"
            >
              Sign In
            </Link>
            <Link 
              href="/dashboard" 
              className="btn-3d-primary text-xs sm:text-sm font-semibold px-3 sm:px-5 h-8 sm:h-10 whitespace-nowrap inline-flex items-center justify-center shrink-0"
            >
              <span className="sm:hidden">Web Dashboard</span>
              <span className="hidden sm:inline">Open Web Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 ml-1 sm:ml-1.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ---------------- SECTION 1: HERO ---------------- */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 leading-[1.05]"
            >
              <span className="animated-black-gray-text">
                Build Smarter Finances with{" "}
              </span>
              <span className="animated-gold-text">
                Finvo
              </span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-500 mb-10 leading-relaxed"
            >
              Track customers, borrow accounts, payments, expenses, income, and business performance from anywhere. Safe, real-time, and mobile-ready.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link 
                href="/download" 
                className="btn-3d-primary w-full sm:w-auto px-9 h-14 text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download App
              </Link>
              <Link 
                href="/dashboard" 
                className="btn-3d-secondary w-full sm:w-auto px-9 h-14 text-sm font-bold inline-flex items-center justify-center gap-2"
              >
                Open Web Dashboard
              </Link>
            </motion.div>
          </div>

          {/* Animated Dashboard Desktop Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, type: "spring", stiffness: 50 }}
            className="relative max-w-5xl mx-auto rounded-2xl border border-neutral-200 bg-white shadow-2xl p-4 md:p-6 group overflow-hidden"
          >
            {/* Window bar */}
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 sm:pb-4 mb-4 gap-2">
              <div className="flex items-center gap-1.5 shrink-0">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-rose-400" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-amber-400" />
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="text-[10px] sm:text-xs font-medium text-neutral-400 bg-neutral-50 px-3 sm:px-4 py-1 rounded-full border border-neutral-100 whitespace-nowrap truncate max-w-[200px] sm:max-w-none text-center">
                dashboard.finvo.com/sharma-kirana
              </div>
              <div className="w-8 sm:w-12 h-2 shrink-0" />
            </div>

            {/* Simulated mini dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 mb-4 sm:mb-6">
              <div className="border border-neutral-100 rounded-xl p-3.5 sm:p-4 bg-neutral-50">
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Today's Sales</span>
                <span className="text-xl sm:text-2xl font-bold text-neutral-950">₹32,450.00</span>
                <span className="text-[11px] sm:text-xs text-emerald-500 font-medium block mt-1">↑ +14.2% from yesterday</span>
              </div>
              <div className="border border-neutral-100 rounded-xl p-3.5 sm:p-4 bg-neutral-50">
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Active Debts (Borrow)</span>
                <span className="text-xl sm:text-2xl font-bold text-amber-600">₹84,120.00</span>
                <span className="text-[11px] sm:text-xs text-neutral-400 block mt-1">12 customers pending</span>
              </div>
              <div className="border border-neutral-100 rounded-xl p-3.5 sm:p-4 bg-neutral-50">
                <span className="text-[10px] sm:text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Monthly Expenses</span>
                <span className="text-xl sm:text-2xl font-bold text-neutral-950">₹18,220.00</span>
                <span className="text-[11px] sm:text-xs text-rose-500 font-medium block mt-1">↓ -8% under average</span>
              </div>
            </div>

            {/* Simulated chart drawing */}
            <div className="border border-neutral-100 rounded-xl p-3.5 sm:p-4 bg-neutral-50/50 mb-4 flex flex-col justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs sm:text-sm font-semibold text-neutral-800 tracking-tight">Weekly Performance Analytics</span>
                <div className="flex items-center gap-3 text-[10px] sm:text-xs shrink-0">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-neutral-900 shrink-0" /> Income</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 shrink-0" /> Expenses</span>
                </div>
              </div>
              
              {/* Graphic bars simulating dynamic charts */}
              <div className="h-32 sm:h-36 flex items-end justify-between gap-2 sm:gap-4 px-1 sm:px-2">
                {[45, 60, 35, 80, 55, 90, 75].map((h, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center justify-end h-full">
                    <div className="w-full flex gap-1 items-end h-full">
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ duration: 1.2, delay: 0.1 * i }}
                        className="flex-1 bg-neutral-900 rounded-t-sm"
                      />
                      <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${h * 0.4}%` }}
                        transition={{ duration: 1.2, delay: 0.1 * i + 0.1 }}
                        className="flex-1 bg-rose-400 rounded-t-sm"
                      />
                    </div>
                    <span className="text-[9px] sm:text-[10px] text-neutral-400 mt-2">Day {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- SECTION 2: TRUST & STATISTICS ---------------- */}
      <section 
        className="bg-neutral-950 text-white py-44 sm:py-60 relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 42%, black 58%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 42%, black 58%, transparent 100%)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">Built for Trust</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-6">
                Security and Availability Your Business Can Depend On
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                We safeguard your bookkeeping. Every log, ledger entry, and transaction is encrypted and mirrored across cloud backups so you never lose track.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { title: "Secure Cloud Storage", desc: "Always backed up" },
                { title: "Firebase Security", desc: "Enterprise protection" },
                { title: "Real-Time Sync", desc: "No manual transfers" },
                { title: "End-to-End Encryption", desc: "Private logs" }
              ].map((item, idx) => (
                <div key={idx} className="border border-neutral-800 p-5 rounded-xl bg-neutral-950/40">
                  <h4 className="text-sm font-semibold text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-neutral-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-16 text-center">
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {stats.businesses.toLocaleString("en-US")}+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Businesses Managed</span>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {(stats.transactions / 1000).toFixed(0)}K+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Transactions Recorded</span>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {stats.users.toLocaleString("en-US")}+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Active Merchants</span>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {stats.accounts.toLocaleString("en-US")}+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Customers Managed</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 3: APP SHOWCASE ---------------- */}
      <section id="showcase" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 mb-6">
            Simplicity at Your Fingertips
          </h2>
          <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed font-normal">
            Browse through some of the core screens in the Finvo mobile application. Swipe or click to view screen mockups.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Showcase Navigation */}
          <div className="lg:col-span-4 flex lg:flex-col overflow-x-auto gap-2.5 pb-2 lg:pb-0 shrink-0 scrollbar-none">
            {showcaseScreens.map((screen) => (
              <button
                key={screen.id}
                onClick={() => setActiveShowcaseTab(screen.id)}
                className={`whitespace-nowrap px-5 py-3 sm:px-6 sm:py-3.5 rounded-full lg:rounded-2xl border text-xs sm:text-sm transition-all shrink-0 text-left ${
                  activeShowcaseTab === screen.id
                    ? "bg-neutral-900 border-neutral-900 text-white shadow-md font-semibold"
                    : "bg-neutral-50 border-neutral-200/80 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100"
                }`}
              >
                {screen.label}
              </button>
            ))}
          </div>

          {/* Interactive Showcase Screen */}
          <div className="lg:col-span-8 flex justify-center py-4">
            <div className="relative w-72 max-w-[288px] h-[520px] sm:h-[560px] bg-neutral-950 rounded-[36px] sm:rounded-[40px] border-[8px] sm:border-[10px] border-neutral-900 shadow-2xl overflow-hidden flex flex-col shrink-0">
              {/* Exact iPhone Pro Dynamic Island */}
              <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-full z-30 flex items-center justify-between px-3 pointer-events-none shadow-md">
                <div className="w-2.5 h-2.5 rounded-full bg-[#0c0c0e] flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-[#16161a]" />
                </div>
                <div className="w-2 h-2 rounded-full bg-[#0a0a0c] flex items-center justify-center">
                  <div className="w-0.5 h-0.5 rounded-full bg-[#181822]" />
                </div>
              </div>

              {/* In-app screens */}
              <div className="flex-1 bg-white pt-9 px-4 flex flex-col justify-between overflow-y-auto">
                <AnimatePresence mode="wait">
                  {activeShowcaseTab === "dashboard" && (
                    <motion.div 
                      key="dashboard"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4 pt-1"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Merchant Home</span>
                        <div className="w-5 h-5 rounded-full bg-neutral-100" />
                      </div>
                      <div className="p-3 bg-neutral-900 text-white rounded-xl">
                        <span className="text-[9px] text-neutral-400">Total Net Income</span>
                        <h4 className="text-lg font-bold whitespace-nowrap">₹76,820.00</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="border border-neutral-100 p-2.5 rounded-xl bg-neutral-50">
                          <span className="text-[9px] text-neutral-400 whitespace-nowrap block">Credit (Given)</span>
                          <span className="text-xs font-bold text-neutral-900 block whitespace-nowrap">₹12,400</span>
                        </div>
                        <div className="border border-neutral-100 p-2.5 rounded-xl bg-neutral-50">
                          <span className="text-[9px] text-neutral-400 whitespace-nowrap block">Debit (Recv)</span>
                          <span className="text-xs font-bold text-amber-600 block whitespace-nowrap">₹4,200</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-neutral-400 block">Quick Action</span>
                        <div className="grid grid-cols-2 gap-2">
                          <button className="h-8 text-[10px] font-medium bg-neutral-100 rounded-lg whitespace-nowrap px-1">Add Customer</button>
                          <button className="h-8 text-[10px] font-medium bg-neutral-900 text-white rounded-lg whitespace-nowrap px-1">Record Sales</button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeShowcaseTab === "ledger" && (
                    <motion.div 
                      key="ledger"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-3 pt-1"
                    >
                      <span className="text-xs font-bold text-neutral-800">Customer Dues</span>
                      <div className="space-y-2">
                        {[
                          { name: "Rahul Verma", bal: "₹4,500 pending", type: "credit" },
                          { name: "Pooja Mehta", bal: "Settled", type: "debit" },
                          { name: "Amit Patel", bal: "₹8,200 pending", type: "credit" }
                        ].map((c, i) => (
                          <div key={i} className="flex justify-between items-center p-2 border border-neutral-100 rounded-lg">
                            <div>
                              <h5 className="text-[11px] font-semibold">{c.name}</h5>
                              <p className="text-[9px] text-neutral-400">{c.type === "credit" ? "Has due balance" : "Balanced balance"}</p>
                            </div>
                            <span className={`text-[10px] font-bold ${c.type === "credit" ? "text-amber-600" : "text-emerald-600"}`}>{c.bal}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeShowcaseTab === "income" && (
                    <motion.div 
                      key="income"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-3 pt-1"
                    >
                      <span className="text-xs font-bold text-neutral-800">Income Logs</span>
                      <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl text-emerald-800">
                        <span className="text-[9px] block">Weekly Direct Sales</span>
                        <span className="text-lg font-bold">₹38,200</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] p-2 border border-neutral-100 rounded-lg">
                          <span>UPI Retail Payment</span>
                          <span className="font-bold text-emerald-600">+₹1,400</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] p-2 border border-neutral-100 rounded-lg">
                          <span>Apparel Wholesale</span>
                          <span className="font-bold text-emerald-600">+₹18,500</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeShowcaseTab === "expense" && (
                    <motion.div 
                      key="expense"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-3 pt-1"
                    >
                      <span className="text-xs font-bold text-neutral-800">Expense Logs</span>
                      <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-rose-800">
                        <span className="text-[9px] block">Rent & Utilities</span>
                        <span className="text-lg font-bold">₹19,500</span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] p-2 border border-neutral-100 rounded-lg">
                          <span>Shop Electricity</span>
                          <span className="font-bold text-rose-600">-₹4,500</span>
                        </div>
                        <div className="flex justify-between items-center text-[10px] p-2 border border-neutral-100 rounded-lg">
                          <span>Wholesale fabric supply</span>
                          <span className="font-bold text-rose-600">-₹15,000</span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeShowcaseTab === "reports" && (
                    <motion.div 
                      key="reports"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-3 text-center py-6 pt-1"
                    >
                      <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center mx-auto mb-2">
                        <FileText className="w-6 h-6" />
                      </div>
                      <h4 className="text-xs font-bold">Monthly Statements</h4>
                      <p className="text-[10px] text-neutral-500 px-4">Generate balance sheets and ledger export packages instantly in PDF/CSV.</p>
                      <button className="w-full h-8 text-[10px] font-medium bg-neutral-900 text-white rounded-lg mt-4">Download PDF Statement</button>
                    </motion.div>
                  )}

                  {activeShowcaseTab === "settings" && (
                    <motion.div 
                      key="settings"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-3 pt-1"
                    >
                      <span className="text-xs font-bold text-neutral-800">Settings</span>
                      <div className="space-y-2 text-[10px]">
                        <div className="flex justify-between items-center p-2 bg-neutral-50 rounded-lg border border-neutral-100">
                          <span>Language: English</span>
                          <span className="text-neutral-400">Change</span>
                        </div>
                        <div className="flex justify-between items-center p-2 bg-neutral-50 rounded-lg border border-neutral-100">
                          <span>Currency: INR (₹)</span>
                          <span className="text-neutral-400">Change</span>
                        </div>
                        <div className="p-2 border border-neutral-100 rounded-lg">
                          <span className="font-bold text-neutral-500 block mb-1">GST Registration</span>
                          <span>07AAAAA1111A1Z1</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Footer simulation */}
                <div className="border-t border-neutral-100 py-3 flex justify-around text-neutral-400 mt-auto">
                  <div className="w-5.5 h-5.5 rounded bg-neutral-100" />
                  <div className="w-5.5 h-5.5 rounded bg-neutral-100" />
                  <div className="w-5.5 h-5.5 rounded bg-neutral-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 4: FEATURES ---------------- */}
      <section id="features" className="py-24 bg-white border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">Powerful Features</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 mb-6">
              Everything Needed for Seamless Accounting
            </h2>
            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed font-normal">
              No complex modules. Finvo combines premium Apple-inspired minimalism with easy tools customized for local merchants.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <div 
                  key={index} 
                  className="border border-neutral-100 p-6 rounded-2xl bg-[#fafafa] hover:bg-white hover:border-neutral-300 hover:shadow-lg transition-all duration-300"
                >
                  <div className={`w-10 h-10 rounded-xl ${feat.color} flex items-center justify-center mb-5`}>
                    <Icon className="w-5.5 h-5.5" />
                  </div>
                  <h3 className="text-base font-bold text-neutral-900 mb-3">{feat.title}</h3>
                  <p className="text-sm text-neutral-500 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 5: FINVO WEB DASHBOARD PROMO ---------------- */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">Web Dashboard</span>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-neutral-900 mb-6 leading-tight">
              Access Your Bookkeeping on Any Big Screen
            </h2>
            <p className="text-base sm:text-lg text-neutral-500 leading-relaxed mb-6">
              Need to review transaction details, view larger customer logs, or run monthly statements from a desktop? Use our read-only Web Dashboard under the Free account, or upgrade to Pro to manage records completely on the web browser.
            </p>
            <div className="space-y-4">
              {[
                "Simultaneous syncing with the Android application",
                "Advanced customer filters and record search features",
                "Printable formats and CSV exports"
              ].map((point, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-neutral-900 text-white flex items-center justify-center">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-sm font-medium text-neutral-700">{point}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link 
                href="/dashboard" 
                className="px-6 h-11 bg-neutral-900 text-white font-medium rounded-full inline-flex items-center justify-center hover:bg-neutral-800 transition-colors shadow-md"
              >
                Go to Web Dashboard
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>

          <div className="bg-neutral-100 rounded-2xl p-6 border border-neutral-200">
            <div className="bg-white rounded-xl shadow-md border border-neutral-100 p-4">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
                <span className="text-xs font-bold text-neutral-800 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Realtime Cloud Synced
                </span>
                <span className="text-[10px] text-neutral-400">Connected: biz_apparel</span>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-neutral-50 rounded-lg flex justify-between items-center">
                  <div>
                    <h5 className="text-xs font-bold">Today's Income</h5>
                    <p className="text-[10px] text-neutral-400">Logged on mobile</p>
                  </div>
                  <span className="text-sm font-bold text-emerald-600">+₹32,000</span>
                </div>
                <div className="p-3 bg-neutral-50 rounded-lg flex justify-between items-center">
                  <div>
                    <h5 className="text-xs font-bold">Wholesale Materials Expense</h5>
                    <p className="text-[10px] text-neutral-400">Logged on Web Dashboard</p>
                  </div>
                  <span className="text-sm font-bold text-rose-500">-₹15,000</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 6: COMPARISON ---------------- */}
      <section className="py-20 bg-neutral-50 border-y border-neutral-200/60">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 mb-6">
              Notebook Ledger vs Finvo
            </h2>
            <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed font-normal">
              Why thousands of local merchants are throwing away their physical account registers.
            </p>
          </div>

          <div className="border border-neutral-200 rounded-2xl bg-white shadow-sm overflow-hidden">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200">
                  <th className="p-4 font-bold text-neutral-700">Capabilities</th>
                  <th className="p-4 font-bold text-neutral-400">Paper Notebook</th>
                  <th className="p-4 sm:p-5 font-black text-base sm:text-xl bg-neutral-100/80 border-l border-neutral-200/80">
                    <span className="animated-gold-text">Finvo</span> <span className="text-neutral-900">SaaS</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {[
                  { metric: "Secure Cloud Backup", note: "No backup, risk of fire/theft", finvo: "Continuous automated backup" },
                  { metric: "Statement Reports", note: "Hours of manual ledger calculation", finvo: "Generated instantly in PDF" },
                  { metric: "Performance Analytics", note: "Cannot calculate trends", finvo: "Detailed charts and metrics" },
                  { metric: "Multi-device Access", note: "Only accessible physically", finvo: "Log in from phone or laptop" },
                  { metric: "Payment Reminders", note: "Manual calls to customers", finvo: "Direct automated WhatsApp requests" }
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/50">
                    <td className="p-4 font-semibold text-neutral-900">{row.metric}</td>
                    <td className="p-4 text-neutral-400">{row.note}</td>
                    <td className="p-4 font-semibold text-neutral-900 bg-neutral-100/30 border-l border-neutral-200/40">{row.finvo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 7: PRICING ---------------- */}
      <section id="pricing" className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">Pricing Plans</span>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 mb-6">
            A Plan Tailored for Every Merchant
          </h2>
          <p className="text-lg sm:text-xl text-neutral-500 leading-relaxed font-normal">
            Start logging for free on your phone, or unlock full database editing controls on the web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* FREE PLAN */}
          <div className="border border-neutral-200 rounded-3xl p-8 bg-white flex flex-col justify-between hover:shadow-lg transition-shadow">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">FREE</span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-neutral-100 rounded-full text-neutral-700">Mobile Essential</span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-neutral-900">₹0</span>
                <span className="text-neutral-400 text-sm"> / forever</span>
              </div>
              <p className="text-sm text-neutral-500 mb-8">
                Perfect for starting shop owners and local retail merchants needing mobile ledger logs.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Mobile App Access (Android & iOS)",
                  "Customer Ledger Management",
                  "Basic Cash Flow Reports",
                  "Read-Only Web Dashboard Access"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-neutral-700">
                    <Check className="w-4 h-4 text-neutral-400" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link 
              href="/dashboard" 
              className="w-full h-11 bg-neutral-50 text-neutral-900 border border-neutral-200 font-medium rounded-xl inline-flex items-center justify-center hover:bg-neutral-100 transition-colors"
            >
              Get Started Free
            </Link>
          </div>

          {/* PRO PLAN */}
          <div className="relative border-2 border-neutral-900 rounded-3xl p-8 bg-white flex flex-col justify-between hover:shadow-xl transition-shadow overflow-hidden">
            {/* Glowing card highlight */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-neutral-900/5 blur-2xl rounded-full" />
            
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-neutral-900">PRO</span>
                <span className="text-xs font-semibold px-2.5 py-1 bg-neutral-950 text-white rounded-full">Recommended</span>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-neutral-900">₹499</span>
                <span className="text-neutral-400 text-sm"> / month</span>
              </div>
              <p className="text-sm text-neutral-500 mb-8">
                For merchants needing full workspace tools across mobile devices and web browser.
              </p>
              <ul className="space-y-4 mb-8">
                {[
                  "Full Web Dashboard Access",
                  "Create, Edit & Delete entries from Web",
                  "Advanced Reports Dashboard",
                  "PDF, Excel & CSV Export tools",
                  "WhatsApp Reminder logs integration",
                  "Priority customer support lines"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-neutral-800 font-medium">
                    <Check className="w-4 h-4 text-neutral-950" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <Link 
              href="/dashboard" 
              className="w-full h-11 bg-neutral-900 text-white font-medium rounded-xl inline-flex items-center justify-center hover:bg-neutral-800 transition-colors shadow-md"
            >
              Upgrade to Pro Workspace
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 8: TESTIMONIALS ---------------- */}
      <section className="bg-[#fafafa] py-24 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">Merchant Reviews</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-900 mb-6">
              Loved by Early Merchant Adopters
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                text: "I used to write all credit accounts in a paper diary. Sometimes pages got torn or dirty. With Finvo, I log it instantly and WhatsApp reminders get paid in 2 days instead of weeks.",
                author: "Anil K. Verma",
                role: "Sharma General Store owner"
              },
              {
                text: "Being a freelance designer, tracking who owes me what across multiple projects was chaotic. Finvo's Web Dashboard makes invoicing and payments incredibly simple.",
                author: "Meera Sen",
                role: "Freelance Creative Designer"
              },
              {
                text: "Our clothing store has multiple cash counters. Real-time syncing ensures that if my cashier logs a debit, I see it on my phone immediately. Perfect multi-device system.",
                author: "Vikram Malhotra",
                role: "VM Apparel Merchant"
              }
            ].map((testi, idx) => (
              <div key={idx} className="bg-white border border-neutral-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex gap-1 text-amber-400 mb-4">
                  {"★★★★★".split("").map((s, i) => <span key={i}>{s}</span>)}
                </div>
                <p className="text-sm text-neutral-600 italic leading-relaxed mb-6">"{testi.text}"</p>
                <div>
                  <h4 className="text-sm font-bold text-neutral-800">{testi.author}</h4>
                  <p className="text-xs text-neutral-400">{testi.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 9: FAQ ---------------- */}
      <section id="faq" className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">FAQ Support</span>
          <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="border border-neutral-200 rounded-2xl bg-white overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => setOpenFaq(openFaq === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left font-bold text-neutral-800"
              >
                <span>{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-neutral-400 transition-transform ${openFaq === index ? "rotate-180" : ""}`} />
              </button>
              <AnimatePresence>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="p-5 border-t border-neutral-100 text-sm text-neutral-500 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- SECTION 10: DOWNLOAD APP ---------------- */}
      <section 
        id="download" 
        className="py-40 sm:py-56 bg-neutral-950 text-white relative overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%, black 60%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 40%, black 60%, transparent 100%)'
        }}
      >
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold tracking-tight mb-6">
            Take Back Control of Your Cash Flow Today
          </h2>
          <p className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto">
            Get Finvo on Web, Windows Desktop PC, or Android Mobile and sync all your customer ledgers seamlessly in real time.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/download" 
              className="bg-white text-neutral-950 font-bold px-8 h-14 rounded-2xl inline-flex items-center justify-center hover:bg-neutral-100 transition-colors shadow-xl gap-2 text-sm"
            >
              <Download className="w-5 h-5" />
              Download Apps (Web, Windows, Android)
            </Link>
            <Link 
              href="/dashboard" 
              className="border border-neutral-700 text-white font-bold px-8 h-14 rounded-2xl inline-flex items-center justify-center hover:bg-neutral-800 hover:border-neutral-500 transition-all text-sm"
            >
              Open Web Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 11: FOOTER WITH DEVELOPER & DARKMATTER BANNER ---------------- */}
      <DeveloperFooter />
    </div>
  );
}
