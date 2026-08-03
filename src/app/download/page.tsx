"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Globe,
  Monitor,
  Smartphone,
  Download,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  QrCode,
  Sparkles,
  RefreshCw,
  ExternalLink,
  ChevronDown
} from "lucide-react";
import DeveloperFooter from "@/components/DeveloperFooter";

export default function DownloadPage() {
  const [downloadToast, setDownloadToast] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [qrTargetUrl, setQrTargetUrl] = useState("https://officialdarkmatter.com");

  React.useEffect(() => {
    if (typeof window !== "undefined") {
      setQrTargetUrl(window.location.origin + "/api/download/android");
    }
  }, []);

  const handleDownload = (fileUrl: string | null, fileName: string, platformName: string) => {
    if (!fileUrl) {
      setDownloadToast(`Finvo ${platformName} is Coming Soon! 🚀 Stay tuned for release.`);
      setTimeout(() => {
        setDownloadToast(null);
      }, 4500);
      return;
    }

    setDownloadToast(`Starting download for ${platformName} (${fileName})...`);
    
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
      setDownloadToast(null);
    }, 4500);
  };

  const platforms = [
    {
      id: "web",
      title: "Web App & Dashboard",
      subtitle: "Instant browser access from any computer, tablet, or device.",
      badge: "Zero Installation Needed",
      badgeColor: "bg-neutral-100 text-neutral-800 border-neutral-250",
      icon: Globe,
      iconColor: "text-neutral-900",
      version: "Web Suite v2.4",
      size: "Instant Cloud Access",
      recommendedFor: "Desktop browsers, laptops, tablets",
      features: [
        "Instant access without downloading software",
        "Full keyboard accessibility & wide-screen layout",
        "Export LEDGER summaries to Excel (.xls) & PDF",
        "PWA support — install as standalone web app",
        "Real-time instant synchronization with cloud"
      ],
      primaryCta: {
        text: "Launch Web Dashboard",
        href: "/dashboard",
        isExternal: false,
        icon: ArrowRight
      },
      secondaryCta: {
        text: "Log In to Workspace",
        href: "/login",
        isExternal: false
      }
    },
    {
      id: "windows",
      title: "Desktop App for Windows",
      subtitle: "Ultra-fast standalone application engineered for Windows PC.",
      badge: "Coming Soon",
      badgeColor: "bg-amber-100 text-amber-900 border-amber-300 font-bold",
      icon: Monitor,
      iconColor: "text-neutral-900",
      version: "v2.4.0 (Coming Soon)",
      size: "Coming Soon",
      recommendedFor: "Windows 10 / 11 PC & Laptops",
      features: [
        "Offline-first engine — record entries without internet",
        "Native Windows system tray & desktop alerts",
        "Lightning-fast keyboard shortcuts (Ctrl+N, Ctrl+F)",
        "Automated background auto-updates",
        "Low RAM footprint & instant boot speed"
      ],
      primaryCta: {
        text: "Download Windows App (.exe) — Coming Soon",
        onClick: () => handleDownload(null, "Finvo-Setup-v2.4.0.exe", "Windows Desktop App"),
        icon: Download
      },
      secondaryCta: {
        text: "Portable ZIP Version — Coming Soon",
        onClick: () => handleDownload(null, "Finvo-Portable-v2.4.0.zip", "Windows Portable ZIP")
      }
    },
    {
      id: "android",
      title: "Android Mobile App",
      subtitle: "Keep your business ledger in your pocket wherever you go.",
      badge: "Mobile Ready",
      badgeColor: "bg-neutral-100 text-neutral-800 border-neutral-250",
      icon: Smartphone,
      iconColor: "text-neutral-900",
      version: "v2.4.0 (Android 7.0+)",
      size: "66.7 MB APK",
      recommendedFor: "Android Phones & Tablets",
      features: [
        "One-click WhatsApp payment & reminder messages",
        "Scan bill receipts with mobile phone camera",
        "Offline SQLite local storage with auto cloud sync",
        "Call customers directly from ledger profiles",
        "Bluetooth thermal printer support for receipts"
      ],
      primaryCta: {
        text: "Download Direct APK",
        onClick: () => handleDownload("/api/download/android", "Finvo-v2.4.0.apk", "Android App APK"),
        icon: Download
      },
      secondaryCta: {
        text: "Direct APK Link (/apk/app-release.apk)",
        href: "/apk/app-release.apk",
        isExternal: false,
        icon: ExternalLink
      }
    }
  ];

  const faqs = [
    {
      q: "Can I use the Web App, Windows Desktop, and Android App together?",
      a: "Yes! All three platforms seamlessly sync through your single Finvo account in real time. Changes made on your mobile phone appear instantly on your Windows PC and Web Dashboard."
    },
    {
      q: "Does the Windows App work without an internet connection?",
      a: "Yes. The Finvo Windows Desktop App and Android App feature offline-first storage. You can record transactions, update customer ledgers, and check balances without internet. Data will automatically upload to the cloud once reconnecting."
    },
    {
      q: "Is my business financial data safe when downloading these apps?",
      a: "Absolutely. All Finvo installation binaries are digitally signed, virus-free, and encrypted with enterprise-grade SSL protocols backed by Firebase Cloud infrastructure."
    },
    {
      q: "How do I install Finvo as a PWA Web App on my laptop?",
      a: "When opening the Web App in Google Chrome or Microsoft Edge, click the 'Install App' icon located on the right side of the address bar. This creates a native desktop shortcut without needing an installer!"
    }
  ];

  return (
    <div className="relative min-h-screen bg-[#fafafa]">
      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none opacity-60" />

      {/* Download Feedback Notification Toast */}
      <AnimatePresence>
        {downloadToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white px-6 py-3.5 rounded-2xl shadow-2xl border border-neutral-700 flex items-center gap-2.5 text-sm font-medium"
          >
            <Download className="w-5 h-5 text-white animate-bounce" strokeWidth={1.75} />
            <span>{downloadToast}</span>
          </motion.div>
        )}
      </AnimatePresence>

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
              <span className="text-neutral-900 font-semibold">Download Apps</span>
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
              href="/about"
              className="text-sm font-medium text-neutral-500 hover:text-neutral-900 transition-colors hidden sm:inline-flex items-center gap-1"
            >
              <span>About Ecosystem</span>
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

      {/* HERO HEADER */}
      <section className="relative pt-16 pb-12 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center">


          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight"
          >
            <span className="animated-black-gray-text">
              Download Finvo for All Your Devices
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-500 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            Manage your daily transactions, customer borrow accounts, and financial reports seamlessly across Web browsers, Windows PC desktop app, and Android mobile phone.
          </motion.p>
        </div>
      </section>

      {/* THREE PLATFORMS DOWNLOAD CARDS */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {platforms.map((p, idx) => {
              const IconComp = p.icon;
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 * idx }}
                  className="bg-white rounded-3xl border border-neutral-200 shadow-xl hover:shadow-2xl transition-all duration-300 p-8 flex flex-col justify-between relative overflow-hidden group"
                >
                  {/* Subtle Card Accent Light */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-neutral-100 rounded-full blur-3xl opacity-60 group-hover:bg-neutral-200 transition-all pointer-events-none" />

                  <div>
                    {/* Header Badge & Monochromatic Theme Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <IconComp className={`w-9 h-9 ${p.iconColor} transition-transform duration-200 group-hover:scale-110 shrink-0`} strokeWidth={1.75} />
                      <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${p.badgeColor}`}>
                        {p.badge}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <h3 className="text-2xl font-bold text-neutral-900 mb-2 tracking-tight">
                      {p.title}
                    </h3>
                    <p className="text-sm text-neutral-500 leading-relaxed mb-6">
                      {p.subtitle}
                    </p>

                    {/* App Metadata Specs */}
                    <div className="bg-neutral-50 rounded-2xl p-4 border border-neutral-150 mb-6 space-y-2 text-xs">
                      <div className="flex items-center justify-between text-neutral-600">
                        <span className="font-medium text-neutral-400">Version:</span>
                        <span className="font-semibold text-neutral-800">{p.version}</span>
                      </div>
                      <div className="flex items-center justify-between text-neutral-600">
                        <span className="font-medium text-neutral-400">Package Size:</span>
                        <span className="font-semibold text-neutral-800">{p.size}</span>
                      </div>
                      <div className="flex items-center justify-between text-neutral-600">
                        <span className="font-medium text-neutral-400">Compatible With:</span>
                        <span className="font-semibold text-neutral-800">{p.recommendedFor}</span>
                      </div>
                    </div>

                    {/* Feature Highlights */}
                    <div className="space-y-3 mb-8">
                      <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">Key Features</h4>
                      {p.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-2 text-xs text-neutral-700 leading-snug">
                          <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0 mt-0.5" strokeWidth={1.75} />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions / CTA Buttons */}
                  <div className="space-y-3 pt-4 border-t border-neutral-100">
                    {p.primaryCta.href ? (
                      <Link
                        href={p.primaryCta.href}
                        target={p.primaryCta.isExternal ? "_blank" : undefined}
                        rel={p.primaryCta.isExternal ? "noopener noreferrer" : undefined}
                        className="btn-3d-primary w-full h-13 text-sm font-bold inline-flex items-center justify-center gap-2 group/btn"
                      >
                        {p.primaryCta.icon && (
                          <p.primaryCta.icon className="w-4.5 h-4.5 group-hover/btn:translate-x-1 transition-transform duration-200" strokeWidth={1.75} />
                        )}
                        <span>{p.primaryCta.text}</span>
                      </Link>
                    ) : (
                      <button
                        onClick={p.primaryCta.onClick}
                        className="btn-3d-primary w-full h-13 text-sm font-bold inline-flex items-center justify-center gap-2 group/btn cursor-pointer"
                      >
                        {p.primaryCta.icon && (
                          <p.primaryCta.icon className="w-4.5 h-4.5 group-hover/btn:translate-x-1 transition-transform duration-200" strokeWidth={1.75} />
                        )}
                        <span>{p.primaryCta.text}</span>
                      </button>
                    )}

                    {p.secondaryCta && (
                      p.secondaryCta.href ? (
                        <Link
                          href={p.secondaryCta.href}
                          target={p.secondaryCta.isExternal ? "_blank" : undefined}
                          rel={p.secondaryCta.isExternal ? "noopener noreferrer" : undefined}
                          className="btn-3d-secondary w-full h-11 text-xs font-semibold inline-flex items-center justify-center gap-2 group/btn"
                        >
                          {p.secondaryCta.icon && (
                            <p.secondaryCta.icon className="w-4 h-4 text-neutral-500 group-hover/btn:text-neutral-900 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-200" strokeWidth={1.75} />
                          )}
                          <span>{p.secondaryCta.text}</span>
                        </Link>
                      ) : (
                        <button
                          onClick={p.secondaryCta.onClick}
                          className="btn-3d-secondary w-full h-11 text-xs font-semibold inline-flex items-center justify-center gap-2 group/btn cursor-pointer"
                        >
                          {p.secondaryCta.icon && (
                            <p.secondaryCta.icon className="w-4 h-4 text-neutral-500 group-hover/btn:text-neutral-900 group-hover/btn:translate-x-0.5 transition-all duration-200" strokeWidth={1.75} />
                          )}
                          <span>{p.secondaryCta.text}</span>
                        </button>
                      )
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* QR CODE SCAN SECTION FOR MOBILE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-neutral-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
          >
            <div className="space-y-4 max-w-xl text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-neutral-200 text-xs font-semibold border border-white/20">
                <QrCode className="w-4 h-4 text-neutral-200" strokeWidth={1.75} />
                <span>Instant Mobile Install</span>
              </div>
              <h3 className="text-3xl font-bold tracking-tight">
                Scan QR Code with Your Phone Camera
              </h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Open your phone's camera or QR code scanner to immediately open the Finvo mobile installation page directly on your Android smartphone.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-neutral-400 justify-center md:justify-start">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-neutral-300" strokeWidth={1.75} />
                  <span>100% Virus & Malware Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-neutral-300" strokeWidth={1.75} />
                  <span>Automatic Realtime Sync</span>
                </div>
              </div>
            </div>

            {/* Real Working Scannable QR Code Display */}
            <div className="bg-white p-6 rounded-2xl text-neutral-900 shadow-2xl flex flex-col items-center gap-3 shrink-0 border border-neutral-150">
              <div className="w-44 h-44 bg-white rounded-xl p-2.5 flex items-center justify-center relative overflow-hidden border border-neutral-200 shadow-inner group">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrTargetUrl)}&margin=4`}
                  alt="Scan to Download Finvo App"
                  className="w-full h-full object-contain rounded-lg transition-transform duration-200 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="text-center space-y-0.5">
                <span className="text-xs font-bold text-neutral-900 block">
                  Scan to Open Mobile App
                </span>
                <span className="text-[10px] text-neutral-400 font-medium">
                  Scan with any Phone Camera
                </span>
              </div>
            </div>
          </motion.div>

          {/* REAL-TIME ECOSYSTEM SYNC BANNER */}
          <div className="mt-16 bg-white rounded-3xl border border-neutral-200 p-8 md:p-12 shadow-xl">
            <div className="text-center max-w-3xl mx-auto mb-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-3 tracking-tight">
                One Account. Three Powerful Interfaces.
              </h3>
              <p className="text-sm text-neutral-500 leading-relaxed">
                Whether you record cash transactions on your mobile phone at the store counter or generate financial reports from your office Windows desktop, Finvo keeps your entire business in sync.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-6 bg-neutral-50/70 rounded-2xl border border-neutral-150 flex items-start gap-4 group hover:bg-neutral-50 transition-colors">
                <Globe className="w-7 h-7 text-neutral-900 shrink-0 group-hover:scale-110 transition-transform duration-200 mt-0.5" strokeWidth={1.75} />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Web Ledger</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    Access financial statements, customer ledgers, and cash flow graphs from any internet browser.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-neutral-50/70 rounded-2xl border border-neutral-150 flex items-start gap-4 group hover:bg-neutral-50 transition-colors">
                <Monitor className="w-7 h-7 text-neutral-900 shrink-0 group-hover:scale-110 transition-transform duration-200 mt-0.5" strokeWidth={1.75} />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Windows App</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    Dedicated desktop app with offline SQLite storage, instant keyboard hotkeys, and system tray alerts.
                  </p>
                </div>
              </div>

              <div className="p-6 bg-neutral-50/70 rounded-2xl border border-neutral-150 flex items-start gap-4 group hover:bg-neutral-50 transition-colors">
                <Smartphone className="w-7 h-7 text-neutral-900 shrink-0 group-hover:scale-110 transition-transform duration-200 mt-0.5" strokeWidth={1.75} />
                <div>
                  <h4 className="text-sm font-bold text-neutral-900 mb-1">Android Mobile</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed">
                    Log daily sales on the go, send automated WhatsApp payment reminders, and scan bills effortlessly.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQS SECTION */}
          <div className="mt-16 max-w-4xl mx-auto">
            <div className="text-center mb-10">
              <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-2">
                Download Frequently Asked Questions
              </h3>
              <p className="text-sm text-neutral-500">
                Have questions about installation, system compatibility, or updates?
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-neutral-200 overflow-hidden shadow-sm hover:border-neutral-300 transition-colors"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm text-neutral-900 cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-neutral-400 transition-transform duration-200 shrink-0 ${
                        activeFaq === index ? "rotate-180 text-neutral-900" : ""
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>
                  <AnimatePresence>
                    {activeFaq === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="p-5 pt-0 border-t border-neutral-100 text-xs sm:text-sm text-neutral-500 leading-relaxed">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER WITH DEVELOPER & DARKMATTER BANNER */}
      <DeveloperFooter />
    </div>
  );
}
