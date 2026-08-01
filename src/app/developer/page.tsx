"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Globe,
  Monitor,
  Cpu,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Layers,
  Terminal,
  Sparkles,
  Building2,
  Lock,
  Workflow
} from "lucide-react";
import DeveloperFooter from "@/components/DeveloperFooter";

export default function DeveloperPage() {
  const techCategories = [
    {
      title: "Mobile App Development",
      role: "Flutter & Dart Specialist",
      icon: Smartphone,
      skills: [
        "Flutter & Dart",
        "Firebase & Firestore",
        "Razorpay Payment Gateway",
        "Google & Apple Sign-In",
        "Offline-First Architecture",
        "Push Notifications",
        "Multi-Language & Currency"
      ],
      desc: "Engineering production-ready iOS and Android mobile applications with clean architecture, fluid animations, and high performance."
    },
    {
      title: "Web SaaS & Frontend",
      role: "Next.js & React Architect",
      icon: Globe,
      skills: [
        "Next.js 15 & React",
        "TypeScript",
        "Tailwind CSS",
        "Admin Dashboards",
        "REST APIs & Realtime Listeners",
        "SEO & Web Vitals Optimization",
        "Glassmorphic UI Systems"
      ],
      desc: "Building modern, scalable web applications, SaaS ledger platforms, and enterprise dashboards with rich user experience."
    },
    {
      title: "Desktop Applications",
      role: "C# .NET 9 & WinUI 3 Developer",
      icon: Monitor,
      skills: [
        "C# & .NET 9",
        "WinUI 3 & Windows App SDK",
        "XAML Layout Systems",
        "MVVM Architecture",
        "SQLite Local Database",
        "System Tray Integration",
        "Dependency Injection"
      ],
      desc: "Constructing high-performance standalone Windows desktop applications built for zero-latency offline business management."
    },
    {
      title: "Software Architecture",
      role: "Clean Architecture & Design Patterns",
      icon: Layers,
      skills: [
        "Clean Architecture",
        "MVVM & Repository Pattern",
        "SOLID Principles",
        "Dependency Injection",
        "Modular Micro-Modules",
        "Scalable Codebases"
      ],
      desc: "Prioritizing maintainability, readability, scalability, and long-term sustainability over quick technical debt fixes."
    },
    {
      title: "Artificial Intelligence",
      role: "AI & LLM System Integration",
      icon: Cpu,
      skills: [
        "OpenAI APIs",
        "Local LLMs & Ollama",
        "Camera OCR Bill Readers",
        "AI Chat Systems",
        "Voice Recognition",
        "Business Automation"
      ],
      desc: "Integrating practical AI capabilities that solve real business problems, automate routine workflows, and deliver tangible user value."
    },
    {
      title: "UI / UX Design Philosophy",
      role: "Apple-Inspired Minimalism",
      icon: Sparkles,
      skills: [
        "Minimalist Apple Aesthetic",
        "Responsive Grid Layouts",
        "Professional Typography",
        "Smooth Framer Motion",
        "Glassmorphism & Micro-Interactions",
        "Dark & Light Modes"
      ],
      desc: "Designing elegant, intuitive interfaces with extreme attention to visual detail, consistency, and friction-free user flows."
    }
  ];

  const engineeringPrinciples = [
    "Production Ready & Enterprise Grade",
    "Security & Privacy First",
    "High Scalability for Millions of Users",
    "Maintainable & Modular Codebase",
    "High Performance & Low Latency",
    "Accessible & Responsive Design"
  ];

  return (
    <div className="relative min-h-screen bg-[#fafafa]">
      {/* Dynamic Background */}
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
              <span className="text-neutral-900 font-semibold">Developer & DarkMatter</span>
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
            <a
              href="https://officialdarkmatter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-3d-secondary text-xs sm:text-sm font-semibold px-3 sm:px-4 h-8 sm:h-10 whitespace-nowrap inline-flex items-center justify-center gap-1.5 shrink-0"
            >
              <span className="hidden xs:inline">DarkMatter</span>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500" strokeWidth={1.75} />
            </a>
            <Link
              href="/download"
              className="btn-3d-primary text-xs sm:text-sm font-semibold px-3 sm:px-5 h-8 sm:h-10 whitespace-nowrap inline-flex items-center justify-center gap-1.5 sm:gap-2 group shrink-0"
            >
              <span>Get Apps</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-200" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO HEADER SECTION */}
      <section className="relative pt-20 pb-16 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neutral-900 text-white text-xs font-semibold mb-6 shadow-md"
          >
            <Terminal className="w-4 h-4 text-neutral-300" strokeWidth={1.75} />
            <span>Dev Bhunwal • Founder & Product Engineer</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mb-6 leading-tight"
          >
            <span className="animated-black-gray-text">
              Dev Bhunwal — Founder & Software Architect
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-neutral-500 max-w-3xl mx-auto leading-relaxed mb-10"
          >
            Founder & CEO of <strong>DarkMatter Technologies</strong>. Multi-platform software engineer designing, architecting, and launching production-ready software ecosystems across Mobile, Web, Desktop, and AI systems.
          </motion.p>
        </div>
      </section>

      {/* ABOUT ME & DARKMATTER TECHNOLOGIES CARD */}
      <section className="pb-20 max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-3xl border border-neutral-200 p-8 sm:p-12 shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-xs font-semibold border border-neutral-250">
                <Building2 className="w-3.5 h-3.5 text-neutral-700" strokeWidth={1.75} />
                <span>DarkMatter Technologies Leadership</span>
              </div>
              <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight">
                Building Production-Grade Software for Real-World Scale
              </h2>
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
                I don't just write code — I design, architect, build, optimize, launch, and continuously improve software products with a strong focus on scalability, maintainability, and exceptional user experience.
              </p>
              <p className="text-neutral-600 leading-relaxed text-sm">
                As Founder & CEO of DarkMatter Technologies, I lead technical architecture and product strategy across complex multi-device platforms. Every project is engineered with strict adherence to industry standards, modular components, and long-term sustainability.
              </p>

              <div className="pt-4 flex flex-wrap gap-4">
                <a
                  href="https://officialdarkmatter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-primary text-xs font-semibold px-6 h-11 inline-flex items-center justify-center gap-2"
                >
                  <span>Visit DarkMatter Website</span>
                  <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
                </a>
                <a
                  href="https://x.com/devbhunwal?s=11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-3d-secondary text-xs font-semibold px-6 h-11 inline-flex items-center justify-center gap-2"
                >
                  <span>Connect on X / Twitter</span>
                  <ExternalLink className="w-4 h-4 text-neutral-500" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            {/* DarkMatter Tech Signature Cybernetic Theme Card */}
            <div className="bg-[#050508] text-white rounded-2xl p-8 flex flex-col justify-between space-y-6 border border-indigo-950 shadow-[0_0_40px_-10px_rgba(99,102,241,0.25)] relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/15 rounded-full blur-2xl opacity-60 pointer-events-none" />
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-950/70 text-indigo-300 text-[11px] font-semibold border border-indigo-800/60 mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_6px_#22d3ee]" />
                  <span>officialdarkmatter.com</span>
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 tracking-tight">
                  DarkMatter Technologies
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  Building premium mobile applications, AI-powered software, SaaS products, Flutter apps, and custom enterprise solutions.
                </p>
                <div className="space-y-3 border-t border-indigo-950/80 pt-4 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Founder & CEO:</span>
                    <span className="font-bold text-white">Dev Bhunwal</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Products Built:</span>
                    <span className="font-bold text-cyan-300">43+ Production Apps</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Flagship SaaS:</span>
                    <span className="font-bold text-white">Finvo Ecosystem</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Official Web:</span>
                    <a href="https://officialdarkmatter.com" target="_blank" rel="noreferrer" className="font-bold text-cyan-400 hover:text-cyan-300 underline">officialdarkmatter.com</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL EXPERTISE GRID */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
            Technical Expertise & Stack
          </h2>
          <p className="text-neutral-500 text-base leading-relaxed">
            Full-stack engineering capabilities across mobile, web, desktop, artificial intelligence, and cloud architectures.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {techCategories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-3xl border border-neutral-200 p-8 shadow-lg hover:shadow-2xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <CatIcon className="w-9 h-9 text-neutral-900 mb-6 group-hover:scale-110 transition-transform duration-200 shrink-0" strokeWidth={1.75} />
                  <h3 className="text-xl font-bold text-neutral-900 mb-1">{cat.title}</h3>
                  <span className="text-xs font-semibold text-neutral-400 block mb-4">{cat.role}</span>
                  <p className="text-xs sm:text-sm text-neutral-500 leading-relaxed mb-6">{cat.desc}</p>

                  <div className="space-y-2 pt-4 border-t border-neutral-100">
                    {cat.skills.map((skill, sIdx) => (
                      <div key={sIdx} className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                        <CheckCircle2 className="w-4 h-4 text-neutral-900 shrink-0" strokeWidth={1.75} />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* FLAGSHIP SAAS PRODUCT: FINVO */}
      <section className="py-20 bg-white border-t border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-neutral-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            <div className="max-w-3xl space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-neutral-200 text-xs font-semibold border border-white/15">
                <Code2 className="w-4 h-4 text-neutral-200" strokeWidth={1.75} />
                <span>Flagship Product Architecture</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                Finvo — Multi-Platform Financial Ecosystem
              </h2>
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
                Finvo is a production-grade SaaS financial management workbook built to replace paper registers for millions of merchants. Designed as a unified 3-layer architecture spanning Web Ledger, Windows Desktop, and Android Mobile.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2 text-xs text-neutral-300">
                <div className="p-3 rounded-xl bg-neutral-800/80 border border-neutral-700/60">
                  <span className="font-semibold text-white block mb-0.5">Real-time Cloud Sync</span>
                  <span className="text-neutral-400">Firebase Firestore</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-800/80 border border-neutral-700/60">
                  <span className="font-semibold text-white block mb-0.5">Offline First Engine</span>
                  <span className="text-neutral-400">SQLite & Local Cache</span>
                </div>
                <div className="p-3 rounded-xl bg-neutral-800/80 border border-neutral-700/60">
                  <span className="font-semibold text-white block mb-0.5">Cross Platform</span>
                  <span className="text-neutral-400">Web, PC, Android</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ENGINEERING PRINCIPLES */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 mb-4">
            Engineering Principles
          </h2>
          <p className="text-neutral-500 text-base leading-relaxed">
            Every product engineered by Dev Bhunwal follows strict core standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {engineeringPrinciples.map((principle, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-neutral-200 shadow-sm flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-neutral-900 shrink-0" strokeWidth={1.75} />
              <span className="text-sm font-semibold text-neutral-800">{principle}</span>
            </div>
          ))}
        </div>
      </section>

      {/* REUSABLE DEVELOPER FOOTER */}
      <DeveloperFooter />
    </div>
  );
}
