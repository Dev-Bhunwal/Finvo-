"use client";

import React from "react";
import Link from "next/link";
import {
  Code2,
  ExternalLink,
  ArrowUpRight,
  Terminal,
  Sparkles
} from "lucide-react";

export default function DeveloperFooter() {
  const techBadges = [
    "Next.js 15",
    "TypeScript",
    "Flutter",
    "WinUI 3 / .NET 9",
    "Firebase Cloud",
    "AI & LLM Integration",
    "Tailwind CSS"
  ];

  return (
    <footer className="bg-white pt-8 pb-12 overflow-hidden">
      {/* ---------------- OFFICIAL DARKMATTER THEMED SEAMLESS SECTION ---------------- */}
      <div 
        className="bg-[#030308] text-white py-36 sm:py-48 relative overflow-hidden mb-16"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, black 35%, black 65%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 35%, black 65%, transparent 100%)'
        }}
      >
        {/* Cybernetic DarkMatter Ambient Cosmic Glows */}
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-indigo-600/30 rounded-full blur-3xl opacity-75 pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-cyan-600/20 rounded-full blur-3xl opacity-70 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-violet-600/20 rounded-full blur-3xl opacity-60 pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#312e81_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-40 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            {/* Powered by DarkMatter Technologies Tag with Glowing Dot */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-indigo-950/80 text-indigo-200 text-xs font-semibold border border-indigo-800/80 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_10px_#22d3ee]" />
              <span className="tracking-wide">Powered by DarkMatter Technologies</span>
            </div>

            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">
              Designed & Engineered by Dev Bhunwal
            </h3>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Founder & CEO of <a href="https://officialdarkmatter.com" target="_blank" rel="noopener noreferrer" className="text-cyan-300 font-bold underline underline-offset-4 hover:text-white transition-colors">DarkMatter Technologies</a>. Multi-Platform Software Architect specializing in Mobile (Flutter), Web (Next.js), Desktop (WinUI 3 / .NET 9), and AI Systems (43+ Production Apps Built).
            </p>

            {/* Technical Expertise Badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {techBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="text-xs font-semibold px-3.5 py-1.5 rounded-xl bg-indigo-950/60 text-slate-200 border border-indigo-800/60 backdrop-blur-md shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Action Buttons for Developer & DarkMatter */}
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3 w-full sm:w-auto shrink-0 pt-4 lg:pt-0 border-t lg:border-t-0 border-indigo-950/60">
            <a
              href="https://officialdarkmatter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 hover:from-indigo-600 hover:to-cyan-600 text-white font-bold px-7 h-13 rounded-2xl inline-flex items-center justify-center gap-2 text-xs sm:text-sm transition-all shadow-[0_0_30px_rgba(99,102,241,0.5)] hover:shadow-[0_0_40px_rgba(34,211,238,0.6)] group"
            >
              <span>Visit DarkMatter Website</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={1.75} />
            </a>

            <Link
              href="/developer"
              className="bg-indigo-950/70 border border-indigo-800/80 text-slate-200 hover:text-white font-semibold px-7 h-13 rounded-2xl inline-flex items-center justify-center gap-2 text-xs sm:text-sm hover:bg-indigo-900/80 hover:border-indigo-700 transition-all group backdrop-blur-md"
            >
              <Code2 className="w-4 h-4 text-cyan-400" strokeWidth={1.75} />
              <span>Developer Profile & Specs</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* ---------------- SITEWIDE FOOTER LINKS GRID ---------------- */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="Finvo Logo" className="w-6 h-6 rounded-md object-contain" />
              <span className="font-bold text-base tracking-tight text-neutral-900">Finvo</span>
            </div>
            <p className="text-xs text-neutral-400 leading-relaxed">
              Premium SaaS financial workbook & ledger system built for local merchants and businesses globally.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">Company</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li><Link href="/about" className="hover:text-neutral-900 transition-colors">About Ecosystem</Link></li>
              <li><Link href="/developer" className="hover:text-neutral-900 transition-colors font-semibold text-neutral-900">Developer Profile</Link></li>
              <li><Link href="/contact" className="hover:text-neutral-900 transition-colors">Contact Support</Link></li>
              <li><Link href="/help-center" className="hover:text-neutral-900 transition-colors">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">Apps</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li><Link href="/download" className="hover:text-neutral-900 transition-colors">Download Hub</Link></li>
              <li><Link href="/download" className="hover:text-neutral-900 transition-colors">Windows Desktop App</Link></li>
              <li><Link href="/download" className="hover:text-neutral-900 transition-colors">Android Mobile App</Link></li>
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
            <h5 className="text-xs font-bold text-neutral-800 uppercase tracking-widest mb-4">DarkMatter Tech</h5>
            <ul className="space-y-2.5 text-xs text-neutral-500">
              <li>
                <a href="https://officialdarkmatter.com" target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors inline-flex items-center gap-1 font-medium text-neutral-900">
                  <span>Official DarkMatter Website</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              </li>
              <li>
                <a href="https://x.com/devbhunwal?s=11" target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors inline-flex items-center gap-1">
                  <span>Twitter / X (@devbhunwal)</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/dev-bhunwal-2484343b1/" target="_blank" rel="noreferrer" className="hover:text-neutral-900 transition-colors inline-flex items-center gap-1">
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3 h-3 text-neutral-400" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ---------------- BOTTOM COPYRIGHT & CREDITS ---------------- */}
        <div className="border-t border-neutral-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-neutral-400">
          <span>&copy; {new Date().getFullYear()} Finvo Inc. All rights reserved.</span>
          <div className="flex items-center gap-2 font-medium text-neutral-600">
            <span>Powered by</span>
            <a
              href="https://officialdarkmatter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-900 font-bold hover:underline"
            >
              DarkMatter Technologies
            </a>
            <span>• Engineered by Dev Bhunwal</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
