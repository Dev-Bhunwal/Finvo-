"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { 
  ArrowLeft, 
  Smartphone, 
  Mail, 
  Check, 
  Sparkles, 
  Lock, 
  Activity, 
  ShieldCheck 
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { signInWithGoogle, signInWithPhoneMock, isSimulated } = useAuth();
  
  const [method, setMethod] = useState<"google" | "phone">("google");
  const [phone, setPhone] = useState("");
  const [otpStep, setOtpStep] = useState(false);
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      alert("Please enter a valid 10-digit phone number.");
      return;
    }
    setLoading(true);
    // Simulate sending OTP
    setTimeout(() => {
      setLoading(false);
      setOtpStep(true);
    }, 1000);
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!otpCode || otpCode.length < 4) {
      alert("Please enter the 4-digit code.");
      return;
    }
    setLoading(true);
    try {
      await signInWithPhoneMock(phone);
      router.push("/dashboard");
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row">
      {/* Visual Sidebar Panel */}
      <div className="hidden md:flex md:w-[42%] bg-neutral-900 text-white p-12 flex-col justify-between relative overflow-hidden">
        {/* Abstract pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_40%)]" />
        
        <div>
          <Link href="/" className="inline-flex items-center gap-2 mb-16">
            <div className="w-8 h-8 rounded-lg bg-white text-neutral-950 flex items-center justify-center font-bold text-lg shadow-sm">
              F
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Finvo</span>
          </Link>
          
          <div className="space-y-8 max-w-sm">
            <h2 className="text-3xl font-bold tracking-tight leading-snug">
              Secure access to your merchant ledger accounts.
            </h2>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Log in with the same credentials used on the Android app to instantly sync pending balances, reports, and payments.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {[
            { label: "End-to-End Encryption", desc: "Your records are fully private" },
            { label: "Multi-Device Locking", desc: "No duplicate session overrides" }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-3 items-start">
              <div className="w-6 h-6 rounded-full bg-neutral-800 text-neutral-300 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <div>
                <h5 className="text-xs font-bold text-white">{item.label}</h5>
                <p className="text-[10px] text-neutral-400">{item.desc}</p>
              </div>
            </div>
          ))}
          <p className="text-[10px] text-neutral-500 pt-4">
            Protected by Firebase authentication protocols.
          </p>
        </div>
      </div>

      {/* Forms Area */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 relative">
        <Link href="/" className="absolute top-6 left-6 md:left-12 inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-neutral-900 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </Link>

        {isSimulated && (
          <div className="mb-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold shadow-sm max-w-sm text-center">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
            Sandbox Active: Testing standard account simulation.
          </div>
        )}

        <div className="w-full max-w-md bg-white border border-neutral-200 p-8 rounded-3xl shadow-sm">
          <div className="mb-8 text-center md:text-left">
            <h1 className="text-2xl font-bold tracking-tight text-neutral-950 mb-2">Merchant Sign In</h1>
            <p className="text-xs text-neutral-400">Choose your preferred verification gateway</p>
          </div>

          {/* Toggle buttons */}
          <div className="grid grid-cols-2 gap-2 bg-neutral-50 p-1.5 rounded-xl border border-neutral-100 mb-8">
            <button
              onClick={() => { setMethod("google"); setOtpStep(false); }}
              className={`h-9 text-xs font-bold rounded-lg transition-all ${
                method === "google"
                  ? "bg-white text-neutral-950 shadow-sm border border-neutral-200"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Google Account
            </button>
            <button
              onClick={() => setMethod("phone")}
              className={`h-9 text-xs font-bold rounded-lg transition-all ${
                method === "phone"
                  ? "bg-white text-neutral-950 shadow-sm border border-neutral-200"
                  : "text-neutral-500 hover:text-neutral-800"
              }`}
            >
              Phone OTP
            </button>
          </div>

          <AnimatePresence mode="wait">
            {method === "google" && (
              <motion.div
                key="google"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                <p className="text-xs text-neutral-500 text-center leading-relaxed">
                  Authenticate your workspace using standard single sign-on.
                </p>
                <button
                  onClick={handleGoogleLogin}
                  disabled={loading}
                  className="w-full h-11 border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 font-semibold rounded-xl flex items-center justify-center gap-2.5 transition-all shadow-sm"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  {loading ? "Signing in..." : "Continue with Google"}
                </button>
              </motion.div>
            )}

            {method === "phone" && (
              <motion.div
                key="phone"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {!otpStep ? (
                  <form onSubmit={handlePhoneSubmit} className="space-y-4">
                    <div>
                      <label className="text-xs font-bold text-neutral-500 block mb-1.5">Mobile Number</label>
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-neutral-400">
                          +91
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                          className="w-full pl-12 pr-4 h-11 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-sm font-medium tracking-wide"
                          placeholder="98765 43210"
                        />
                      </div>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-11 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold rounded-xl flex items-center justify-center transition-all shadow-md"
                    >
                      {loading ? "Sending OTP..." : "Request Verification Code"}
                    </button>
                  </form>
                ) : (
                  <form onSubmit={handleOtpVerify} className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-1.5">
                        <label className="text-xs font-bold text-neutral-500">Enter 4-Digit Code</label>
                        <button
                          type="button"
                          onClick={() => setOtpStep(false)}
                          className="text-[11px] font-bold text-neutral-400 hover:text-neutral-800 transition-colors"
                        >
                          Change Number
                        </button>
                      </div>
                      <input
                        type="text"
                        required
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, "").slice(0, 4))}
                        className="w-full px-4 h-11 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-center text-lg font-bold tracking-widest"
                        placeholder="••••"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full h-11 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold rounded-xl flex items-center justify-center transition-all shadow-md"
                    >
                      {loading ? "Verifying..." : "Verify & Open Dashboard"}
                    </button>
                    <p className="text-[10px] text-neutral-400 text-center">
                      Simulated verification code. Enter any 4-digit code to log in.
                    </p>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
