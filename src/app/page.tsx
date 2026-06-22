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

export default function LandingPage() {
  const { user } = useAuth();
  const [activeShowcaseTab, setActiveShowcaseTab] = useState("dashboard");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [stats, setStats] = useState({
    businesses: 45000,
    transactions: 2800000,
    users: 120000,
    accounts: 670000
  });

  // Small effect to count stats upwards slightly for a live feel
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prev => ({
        businesses: prev.businesses + Math.floor(Math.random() * 2),
        transactions: prev.transactions + Math.floor(Math.random() * 5),
        users: prev.users + Math.floor(Math.random() * 2),
        accounts: prev.accounts + Math.floor(Math.random() * 3)
      }));
    }, 4000);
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
      color: "bg-blue-50 text-blue-600"
    },
    {
      title: "Udhar Tracking",
      desc: "Record pending dues and credits instantly. Balance fields auto-update in real time with every entry.",
      icon: CreditCard,
      color: "bg-amber-50 text-amber-600"
    },
    {
      title: "Income Tracking",
      desc: "Log daily sales and other direct earnings. Categorize transactions to see what generates the most revenue.",
      icon: TrendingUp,
      color: "bg-emerald-50 text-emerald-600"
    },
    {
      title: "Expense Tracking",
      desc: "Keep a tab on rent, supplies, bills, and miscellaneous expenses. Identify channels draining cash flow.",
      icon: TrendingDown,
      color: "bg-rose-50 text-rose-600"
    },
    {
      title: "Cloud Sync",
      desc: "Data syncs instantly across devices. Work on your mobile phone or desktop website simultaneously.",
      icon: RefreshCw,
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      title: "WhatsApp Payment Reminders",
      desc: "Send friendly debt collection requests with pre-filled payment details directly through WhatsApp.",
      icon: MessageSquare,
      color: "bg-green-50 text-green-600"
    },
    {
      title: "Business Reports",
      desc: "Generate monthly and weekly statement cards. Export summaries to review with partners or accountants.",
      icon: FileText,
      color: "bg-purple-50 text-purple-600"
    },
    {
      title: "Multi Device Access",
      desc: "Log in with the same account across smartphones, tablets, and laptops. Keep your team on the same page.",
      icon: Smartphone,
      color: "bg-sky-50 text-sky-600"
    },
    {
      title: "Analytics Dashboard",
      desc: "Understand cash flow trends, credit ratios, and customer retention at a glance with clean visual aids.",
      icon: Activity,
      color: "bg-violet-50 text-violet-600"
    },
    {
      title: "Secure Backup",
      desc: "Protected by Firebase security protocols and auto-backups. Rest assured that files are safe from hardware loss.",
      icon: Lock,
      color: "bg-slate-50 text-slate-800"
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
      {/* Dynamic Grid Background Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />

      {/* ---------------- SECTION 11: HEADER (NAVBAR) ---------------- */}
      <nav className="sticky top-0 z-50 glass-nav">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-neutral-900 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                F
              </div>
              <span className="font-bold text-xl tracking-tight text-neutral-900">Finvo</span>
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-600">
              <a href="#features" className="hover:text-neutral-900 transition-colors">Features</a>
              <a href="#showcase" className="hover:text-neutral-900 transition-colors">App Showcase</a>
              <a href="#pricing" className="hover:text-neutral-900 transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-neutral-900 transition-colors">FAQ</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="text-sm font-medium text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              Sign In
            </Link>
            <Link 
              href="/dashboard" 
              className="text-sm font-medium bg-neutral-900 text-white px-4 h-9 rounded-full inline-flex items-center justify-center hover:bg-neutral-800 transition-colors shadow-sm"
            >
              Open Web Dashboard
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ---------------- SECTION 1: HERO ---------------- */}
      <section className="relative pt-20 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold mb-6 shadow-sm border border-neutral-200"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Smarter Financial Control for Small Businesses
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 mb-6 leading-tight"
            >
              Manage Your Business Finances Smarter with <span className="underline decoration-neutral-400">Finvo</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-neutral-500 mb-10 leading-relaxed"
            >
              Track customers, udhar accounts, payments, expenses, income, and business performance from anywhere. Safe, real-time, and mobile-ready.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a 
                href="#download" 
                className="w-full sm:w-auto px-8 h-12 rounded-full bg-neutral-900 text-white font-medium inline-flex items-center justify-center hover:bg-neutral-800 transition-colors shadow-lg shadow-neutral-200"
              >
                <Download className="w-5 h-5 mr-2" />
                Download Android App
              </a>
              <Link 
                href="/dashboard" 
                className="w-full sm:w-auto px-8 h-12 rounded-full bg-white border border-neutral-200 text-neutral-900 font-medium inline-flex items-center justify-center hover:bg-neutral-50 transition-colors shadow-sm"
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
            <div className="flex items-center justify-between border-b border-neutral-100 pb-4 mb-4">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-400" />
                <div className="w-3 h-3 rounded-full bg-amber-400" />
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
              </div>
              <div className="text-xs font-medium text-neutral-400 bg-neutral-50 px-4 py-1 rounded-full border border-neutral-100">
                dashboard.finvo.com/sharma-kirana
              </div>
              <div className="w-12 h-2" />
            </div>

            {/* Simulated mini dashboard */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Today's Sales</span>
                <span className="text-2xl font-bold text-neutral-950">₹32,450.00</span>
                <span className="text-xs text-emerald-500 font-medium block mt-1">↑ +14.2% from yesterday</span>
              </div>
              <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Active Debts (Udhar)</span>
                <span className="text-2xl font-bold text-amber-600">₹84,120.00</span>
                <span className="text-xs text-neutral-400 block mt-1">12 customers pending</span>
              </div>
              <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50">
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Monthly Expenses</span>
                <span className="text-2xl font-bold text-neutral-950">₹18,220.00</span>
                <span className="text-xs text-rose-500 font-medium block mt-1">↓ -8% under average</span>
              </div>
            </div>

            {/* Simulated chart drawing */}
            <div className="border border-neutral-100 rounded-xl p-4 bg-neutral-50/50 mb-4 h-60 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-neutral-800">Weekly Performance Analytics</span>
                <div className="flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-neutral-900" /> Income</span>
                  <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500" /> Expenses</span>
                </div>
              </div>
              
              {/* Graphic bars simulating dynamic charts */}
              <div className="h-36 flex items-end justify-between gap-4 px-2">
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
                    <span className="text-[10px] text-neutral-400 mt-2">Day {i + 1}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Parallax Floating Cards */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-8 top-24 hidden lg:flex items-center gap-3 bg-white p-3.5 rounded-xl border border-neutral-200 shadow-lg max-w-xs"
            >
              <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold text-sm">
                +
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-800">Payment Verified</h4>
                <p className="text-[10px] text-neutral-400">₹8,000 received from Rahul V.</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-8 bottom-16 hidden lg:flex items-center gap-3 bg-white p-3.5 rounded-xl border border-neutral-200 shadow-lg max-w-xs"
            >
              <div className="w-9 h-9 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center font-bold text-sm">
                !
              </div>
              <div>
                <h4 className="text-xs font-bold text-neutral-800">Udhar Alert</h4>
                <p className="text-[10px] text-neutral-400">Due reminder sent to Sanjay</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ---------------- SECTION 2: TRUST & STATISTICS ---------------- */}
      <section className="bg-neutral-900 text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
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

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-neutral-800 pt-16 text-center">
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {stats.businesses.toLocaleString()}+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Businesses Managed</span>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {(stats.transactions / 1000000).toFixed(1)}M+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Transactions Recorded</span>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {stats.users.toLocaleString()}+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Active Merchants</span>
            </div>
            <div>
              <span className="text-3xl md:text-4xl font-bold block mb-1">
                {stats.accounts.toLocaleString()}+
              </span>
              <span className="text-xs text-neutral-400 uppercase tracking-widest font-medium">Customers Managed</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 3: APP SHOWCASE ---------------- */}
      <section id="showcase" className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
            Simplicity at Your Fingertips
          </h2>
          <p className="text-neutral-500">
            Browse through some of the core screens in the Finvo mobile application. Swipe or click to view screen mockups.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Showcase Navigation */}
          <div className="lg:col-span-4 space-y-2">
            {showcaseScreens.map((screen) => (
              <button
                key={screen.id}
                onClick={() => setActiveShowcaseTab(screen.id)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  activeShowcaseTab === screen.id
                    ? "bg-white border-neutral-300 shadow-md font-semibold text-neutral-900"
                    : "border-transparent text-neutral-500 hover:text-neutral-800"
                }`}
              >
                {screen.label}
              </button>
            ))}
          </div>

          {/* Interactive Showcase Screen */}
          <div className="lg:col-span-8 flex justify-center bg-neutral-100/50 rounded-2xl p-10 border border-neutral-200">
            <div className="relative w-72 h-[560px] bg-neutral-950 rounded-[40px] border-[10px] border-neutral-900 shadow-2xl overflow-hidden flex flex-col">
              {/* Speaker pill */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-neutral-900 rounded-full z-20 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-neutral-800" />
              </div>

              {/* In-app screens */}
              <div className="flex-1 bg-white pt-8 px-4 flex flex-col justify-between overflow-y-auto">
                <AnimatePresence mode="wait">
                  {activeShowcaseTab === "dashboard" && (
                    <motion.div 
                      key="dashboard"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">Merchant Home</span>
                        <div className="w-5 h-5 rounded-full bg-neutral-100" />
                      </div>
                      <div className="p-3 bg-neutral-900 text-white rounded-xl">
                        <span className="text-[9px] text-neutral-400">Total Net Income</span>
                        <h4 className="text-lg font-bold">₹76,820.00</h4>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="border border-neutral-100 p-2.5 rounded-xl bg-neutral-50">
                          <span className="text-[9px] text-neutral-400">Credit (Given)</span>
                          <span className="text-xs font-bold text-neutral-900 block">₹12,400</span>
                        </div>
                        <div className="border border-neutral-100 p-2.5 rounded-xl bg-neutral-50">
                          <span className="text-[9px] text-neutral-400">Debit (Recv)</span>
                          <span className="text-xs font-bold text-amber-600 block">₹4,200</span>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-neutral-400 block">Quick Action</span>
                        <div className="grid grid-cols-2 gap-2">
                          <button className="h-8 text-[10px] font-medium bg-neutral-100 rounded-lg">Add Customer</button>
                          <button className="h-8 text-[10px] font-medium bg-neutral-900 text-white rounded-lg">Record Sales</button>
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
                      className="space-y-3"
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
                      className="space-y-3"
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
                      className="space-y-3"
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
                      className="space-y-3 text-center py-6"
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
                      className="space-y-3"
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
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">Powerful Features</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
              Everything Needed for Seamless Accounting
            </h2>
            <p className="text-neutral-500 leading-relaxed">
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
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">Web Dashboard</span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mb-6">
              Access Your Bookkeeping on Any Big Screen
            </h2>
            <p className="text-neutral-500 leading-relaxed mb-6">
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
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4">
              Notebook Ledger vs Finvo
            </h2>
            <p className="text-neutral-500">
              Why thousands of local merchants are throwing away their physical account registers.
            </p>
          </div>

          <div className="border border-neutral-200 rounded-2xl bg-white shadow-sm overflow-hidden">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200">
                  <th className="p-4 font-bold text-neutral-700">Capabilities</th>
                  <th className="p-4 font-bold text-neutral-400">Paper Notebook</th>
                  <th className="p-4 font-bold text-neutral-900 bg-neutral-100/50">Finvo SaaS</th>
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
                    <td className="p-4 text-neutral-800 font-medium bg-neutral-100/20">{row.finvo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 7: PRICING ---------------- */}
      <section id="pricing" className="py-24 max-w-6xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">Pricing Plans</span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
            A Plan Tailored for Every Merchant
          </h2>
          <p className="text-neutral-500">
            Start logging for free on your phone, or unlock full database editing controls on the web.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* FREE PLAN */}
          <div className="border border-neutral-200 rounded-3xl p-8 bg-white flex flex-col justify-between hover:shadow-lg transition-shadow">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-bold uppercase tracking-widest text-neutral-400">Free Tier</span>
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
                <span className="text-sm font-bold uppercase tracking-widest text-neutral-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
                  Pro Tier
                </span>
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
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-2">Merchant Reviews</span>
            <h2 className="text-3xl font-bold tracking-tight text-neutral-900 mb-4">
              Trusted by 10,000+ Business Owners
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
      <section id="download" className="py-24 bg-neutral-900 text-white relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl font-bold tracking-tight mb-6">
            Take Back Control of Your Cash Flow Today
          </h2>
          <p className="text-lg text-neutral-400 mb-10 max-w-2xl mx-auto">
            Install the Finvo application on your Android phone and sync calculations with your desktop workspace.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="https://play.google.com/store" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-white text-neutral-950 font-bold px-8 h-14 rounded-2xl inline-flex items-center justify-center hover:bg-neutral-100 transition-colors shadow-xl"
            >
              <Smartphone className="w-6 h-6 mr-2" />
              Get on Google Play
            </a>
            <Link 
              href="/dashboard" 
              className="border border-neutral-700 text-white font-bold px-8 h-14 rounded-2xl inline-flex items-center justify-center hover:bg-neutral-800 hover:border-neutral-500 transition-all"
            >
              Open Web Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- SECTION 11: FOOTER ---------------- */}
      <footer className="bg-white border-t border-neutral-200 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center text-white font-bold text-sm shadow-sm">
                F
              </div>
              <span className="font-bold text-base tracking-tight text-neutral-900">Finvo</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Premium finance bookkeeping dashboard and SaaS tools for local stores and merchants.
            </p>
          </div>
          <div>
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">Company</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li><Link href="/about" className="hover:text-neutral-900 transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-neutral-900 transition-colors">Contact Support</Link></li>
              <li><Link href="/help-center" className="hover:text-neutral-900 transition-colors">Help Center</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">Legal</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li><Link href="/privacy-policy" className="hover:text-neutral-900 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="hover:text-neutral-900 transition-colors">Terms of Service</Link></li>
              <li><Link href="/refund-policy" className="hover:text-neutral-900 transition-colors">Refund Policy</Link></li>
              <li><Link href="/cookies-policy" className="hover:text-neutral-900 transition-colors">Cookies Policy</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">Dashboard</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li><Link href="/login" className="hover:text-neutral-900 transition-colors">Login Workspace</Link></li>
              <li><Link href="/dashboard" className="hover:text-neutral-900 transition-colors">Web Ledger</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">Connect</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors">Twitter / X</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors">LinkedIn</a></li>
              <li><a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors">GitHub</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 border-t border-neutral-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
          <span>&copy; {new Date().getFullYear()} Finvo Inc. All rights reserved.</span>
          <span>Made in India for small businesses globally.</span>
        </div>
      </footer>
    </div>
  );
}
