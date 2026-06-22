"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  listenToCollection, 
  updateDoc, 
  insertDoc,
  createAuditLog, 
  createNotification 
} from "@/lib/db";
import { 
  Settings, 
  CreditCard, 
  Sparkles, 
  Check, 
  Bell, 
  Save, 
  X, 
  AlertCircle 
} from "lucide-react";

export default function SettingsPage() {
  const { user, business, refreshBusiness } = useAuth();
  
  const [bizName, setBizName] = useState("");
  const [address, setAddress] = useState("");
  const [gstNum, setGstNum] = useState("");
  const [currency, setCurrency] = useState("INR");
  const [language, setLanguage] = useState("English");
  
  const [whatsapp, setWhatsapp] = useState(true);
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);

  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Checkout simulator states
  const [showCheckout, setShowCheckout] = useState(false);
  const [paying, setPaying] = useState(false);

  // Load configuration settings
  useEffect(() => {
    if (!business) {
      setLoading(false);
      return;
    }
    setLoading(true);

    // Seed defaults
    setBizName(business.businessName);
    setAddress(business.address || "");
    setGstNum(business.gstNumber || "");

    const unsub = listenToCollection<any>(
      "settings",
      [{ field: "businessId", op: "==", value: business.businessId }],
      (data) => {
        if (data && data.length > 0) {
          const s = data[0];
          setCurrency(s.currency || "INR");
          setLanguage(s.language || "English");
          if (s.notificationPreferences) {
            setWhatsapp(!!s.notificationPreferences.whatsapp);
            setEmailNotif(!!s.notificationPreferences.email);
            setSmsNotif(!!s.notificationPreferences.sms);
          }
        }
        setLoading(false);
      }
    );

    return () => unsub();
  }, [business]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);

    try {
      if (business) {
        // Update existing business document
        await updateDoc("businesses", business.businessId, {
          businessName: bizName,
          address,
          gstNumber: gstNum
        });

        // Update settings document
        const settingsId = business.businessId;
        await updateDoc("settings", settingsId, {
          currency,
          language,
          notificationPreferences: {
            whatsapp,
            email: emailNotif,
            sms: smsNotif
          }
        });

        await refreshBusiness();

        await createAuditLog(user.uid, business.businessId, "SETTINGS_UPDATE", { bizName, currency, language });
        await createNotification(user.uid, "Settings Saved", "Your shop settings and contact choices have been updated.", "announcement");
        
        alert("Settings saved successfully!");
      } else {
        // Create new business profile!
        const bizId = "biz_" + Math.random().toString(36).substring(2, 11);
        const newBiz = {
          businessId: bizId,
          ownerUid: user.uid,
          businessName: bizName || "My Shop",
          businessType: "General Retail",
          address: address || "Not configured",
          gstNumber: gstNum || "",
          createdAt: new Date().toISOString()
        };
        await insertDoc("businesses", bizId, newBiz);

        // Create new settings document
        await insertDoc("settings", bizId, {
          settingsId: bizId,
          businessId: bizId,
          ownerUid: user.uid,
          currency,
          language,
          notificationPreferences: {
            whatsapp,
            email: emailNotif,
            sms: smsNotif
          }
        });

        await refreshBusiness();

        await createAuditLog(user.uid, bizId, "SETTINGS_CREATE", { bizName, currency, language });
        await createNotification(user.uid, "Business Configured", "Your business profile has been initialized.", "announcement");
        
        alert("Business profile created successfully!");
      }
    } catch (e) {
      console.error(e);
      alert("Failed to save settings: " + (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  // Razorpay Payment Simulation
  const handleUpgradePayment = async (status: "success" | "failed") => {
    if (!user) return;
    setPaying(true);

    setTimeout(async () => {
      if (status === "success") {
        const paymentId = "pay_" + Math.random().toString(36).substring(2, 11);
        const subId = "sub_" + Math.random().toString(36).substring(2, 11);

        const newPayment = {
          paymentId,
          uid: user.uid,
          plan: "pro",
          amount: 499,
          currency: "INR",
          status: "success",
          createdAt: new Date().toISOString()
        };

        const newSub = {
          subscriptionId: subId,
          uid: user.uid,
          plan: "pro",
          status: "active",
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // 1 year
          paymentId
        };

        // Write documents
        await insertDoc("payments", paymentId, newPayment);
        await insertDoc("subscriptions", subId, newSub);

        // Upgrade user status profile
        await updateDoc("users", user.uid, {
          subscriptionPlan: "pro",
          subscriptionStatus: "active"
        });

        // Audit & notifications
        await createAuditLog(user.uid, business?.businessId || "none", "SUBSCRIPTION_UPGRADE", { plan: "pro", amount: 499 });
        await createNotification(
          user.uid,
          "Pro Membership Unlocked",
          "Success! Your business profile has been upgraded to Pro. Enjoy full web workspace database controls.",
          "security"
        );

        alert("Payment Successful! Your workspace has been upgraded to Pro. Please wait for page reload.");
        window.location.reload();
      } else {
        alert("Payment Verification Failed. Please check your simulated bank balance and try again.");
      }
      setPaying(false);
      setShowCheckout(false);
    }, 1500);
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
      </div>
    );
  }

  const isPro = user.subscriptionPlan === "pro" || user.subscriptionPlan === "admin";

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-neutral-900">Settings</h1>
        <p className="text-xs text-neutral-400 mt-0.5 font-medium">Configure store details and payment subscriptions</p>
      </div>

      {/* Subscription Card */}
      <div className="border border-neutral-200 bg-white rounded-3xl p-6 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden">
        <div className="space-y-2">
          <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest block">Subscription Plan</span>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold capitalize text-neutral-950">
              {user.subscriptionPlan} Plan
            </h3>
            {isPro && (
              <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                <Check className="w-3 h-3" /> Active
              </span>
            )}
          </div>
          <p className="text-xs text-neutral-500 max-w-md leading-normal">
            {isPro 
              ? "Your premium merchant subscription is active. You have full edit access to modify, add, or delete customers and ledger entries."
              : "You are on the Free Plan. Web access is read-only. Upgrade to write, edit, and export statements."}
          </p>
        </div>

        {!isPro ? (
          <button
            onClick={() => setShowCheckout(true)}
            className="px-6 h-10 rounded-full bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-sm shrink-0"
          >
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            Upgrade to Pro — ₹499/mo
          </button>
        ) : (
          <div className="text-xs font-bold text-neutral-400">Renews automatically</div>
        )}
      </div>

      {/* Settings Form */}
      <form onSubmit={handleSaveSettings} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: General Store Settings */}
        <div className="md:col-span-8 bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-neutral-800 border-b border-neutral-100 pb-3">Business General Information</h3>
          
          <div>
            <label className="text-xs font-bold text-neutral-500 block mb-1">Business Name *</label>
            <input
              type="text"
              required
              value={bizName}
              onChange={(e) => setBizName(e.target.value)}
              className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-bold text-neutral-950"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-neutral-500 block mb-1">Base Currency</label>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-bold"
              >
                <option value="INR">INR (₹) Rupees</option>
                <option value="USD">USD ($) Dollars</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-neutral-500 block mb-1">Language Selection</label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-semibold"
              >
                <option value="English">English</option>
                <option value="Hindi">Hindi (हिंदी)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-neutral-500 block mb-1">GST Registration Number</label>
            <input
              type="text"
              value={gstNum}
              onChange={(e) => setGstNum(e.target.value.toUpperCase())}
              placeholder="07AAAAA1111A1Z1 (Optional)"
              className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-neutral-500 block mb-1">Physical Billing Address</label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full h-20 px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium resize-none"
            />
          </div>
        </div>

        {/* Right: Notifications & Actions */}
        <div className="md:col-span-4 space-y-6">
          <div className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-neutral-800 border-b border-neutral-100 pb-3 flex items-center gap-2">
              <Bell className="w-4 h-4 text-neutral-500" /> Notifications
            </h3>

            <div className="space-y-3">
              {[
                { label: "WhatsApp Payment Reminders", val: whatsapp, set: setWhatsapp, desc: "Send pre-filled due links" },
                { label: "Email Statements", val: emailNotif, set: setEmailNotif, desc: "Send monthly ledger PDFs" },
                { label: "SMS Alerts", val: smsNotif, set: setSmsNotif, desc: "Due balances SMS logs" }
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center gap-2 py-1">
                  <div>
                    <span className="text-xs font-bold text-neutral-800 block">{item.label}</span>
                    <span className="text-[9px] text-neutral-400">{item.desc}</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={item.val}
                    onChange={(e) => item.set(e.target.checked)}
                    className="w-4 h-4 accent-neutral-950 rounded cursor-pointer"
                  />
                </div>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full h-11 bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-100 text-white font-bold text-xs rounded-2xl flex items-center justify-center gap-2 shadow-md transition-colors"
          >
            <Save className="w-4.5 h-4.5" />
            {saving ? "Saving Configuration..." : "Save All Settings"}
          </button>
        </div>
      </form>

      {/* ---------------- RAZORPAY BILLING CHECKOUT MOCKUP ---------------- */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowCheckout(false)} />
          <div className="bg-white border border-neutral-200 w-full max-w-sm rounded-3xl p-6 shadow-2xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            {/* Razorpay header logo mockup */}
            <div className="flex justify-between items-center pb-3 border-b border-neutral-100 mb-5">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-neutral-900 flex items-center justify-center font-bold text-xs text-white">R</div>
                <span className="text-xs font-bold text-neutral-800">Razorpay Secure Checkout</span>
              </div>
              <button onClick={() => setShowCheckout(false)} className="p-1 hover:bg-neutral-100 rounded-lg">
                <X className="w-4 h-4 text-neutral-400" />
              </button>
            </div>

            <div className="text-center space-y-4 py-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 text-neutral-800 text-[10px] font-semibold border border-neutral-200">
                Merchant: Finvo Premium Billing
              </div>
              <div>
                <span className="text-[10px] text-neutral-400 block font-bold uppercase tracking-wider">Total Charge</span>
                <span className="text-3xl font-extrabold text-neutral-900">₹499.00 INR</span>
                <span className="text-[10px] text-neutral-500 block mt-1">Plan: Finvo Pro Workspace License</span>
              </div>
            </div>

            <div className="space-y-2.5 mt-6">
              <button
                onClick={() => handleUpgradePayment("success")}
                disabled={paying}
                className="w-full h-11 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-2"
              >
                {paying ? "Verifying Transaction..." : "Simulate Successful Payment"}
              </button>
              <button
                onClick={() => handleUpgradePayment("failed")}
                disabled={paying}
                className="w-full h-10 bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs rounded-xl flex items-center justify-center"
              >
                Simulate Payment Failure
              </button>
            </div>

            <p className="text-[9px] text-neutral-400 text-center mt-4">
              This is a secure local simulation sandbox. No real money will be charged.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
