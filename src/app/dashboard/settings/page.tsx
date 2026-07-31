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
    if (!user || !user.profile) {
      setLoading(false);
      return;
    }
    setLoading(true);

    const profile = user.profile;
    setBizName(profile.businessName || "DarkMatter");
    setAddress(profile.address || "");
    setGstNum(profile.gstNumber || "");
    setCurrency(profile.currency || "INR");
    setLanguage(profile.language || "English");

    if (profile.notificationPreferences) {
      setWhatsapp(!!profile.notificationPreferences.whatsapp);
      setEmailNotif(!!profile.notificationPreferences.email);
      setSmsNotif(!!profile.notificationPreferences.sms);
    } else {
      setWhatsapp(true);
      setEmailNotif(true);
      setSmsNotif(false);
    }

    setLoading(false);
  }, [user]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);

    try {
      const updatedProfile = {
        ...user.profile,
        businessName: bizName,
        address,
        gstNumber: gstNum,
        currency,
        language,
        notificationPreferences: {
          whatsapp,
          email: emailNotif,
          sms: smsNotif
        }
      };

      // Save to user profile document /users/{userId}
      await updateDoc("users", user.uid, {
        profile: updatedProfile
      });

      await refreshBusiness();

      await createAuditLog(user.uid, "none", "SETTINGS_UPDATE", { bizName, currency, language });
      await createNotification(user.uid, "Settings Saved", "Your shop settings and contact choices have been updated.", "announcement");
      
      alert("Settings saved successfully!");
    } catch (e) {
      console.error(e);
      alert("Failed to save settings: " + (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  // Real Razorpay Checkout flow wired to the backend order + verify routes
  const loadRazorpayScript = () => {
    return new Promise<boolean>((resolve) => {
      if (typeof window !== "undefined" && (window as any).Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleUpgradePayment = async () => {
    if (!user) return;
    setPaying(true);

    try {
      // 1. Create an order on the backend
      const orderRes = await fetch("/api/payments/razorpay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 49900, currency: "INR", plan: "pro" }),
      });
      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.id) {
        throw new Error(orderData.error || "Could not create Razorpay order");
      }

      // 2. Load the checkout script
      const scriptReady = await loadRazorpayScript();
      if (!scriptReady || !(window as any).Razorpay) {
        throw new Error("Razorpay checkout failed to load");
      }

      const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

      const options = {
        key: keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Finvo Premium",
        description: "Finvo Pro Workspace License",
        order_id: orderData.id,
        prefill: {
          name: user.profile?.businessName || "",
          email: user.email || "",
        },
        theme: { color: "#0a0a0a" },
        handler: async (response: any) => {
          try {
            // 3. Verify the signature on the backend
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });
            const verifyData = await verifyRes.json();
            if (!verifyRes.ok || !verifyData.success) {
              throw new Error(verifyData.error || "Payment signature verification failed");
            }

            // 4. Persist payment + subscription + upgrade the user profile
            const paymentId = response.razorpay_payment_id;
            const subId = "sub_" + Math.random().toString(36).substring(2, 11);

            await insertDoc("payments", paymentId, {
              paymentId,
              uid: user.uid,
              plan: "pro",
              amount: 499,
              currency: "INR",
              status: "success",
              createdAt: new Date().toISOString(),
            });
            await insertDoc("subscriptions", subId, {
              subscriptionId: subId,
              uid: user.uid,
              plan: "pro",
              status: "active",
              startDate: new Date().toISOString(),
              endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
              paymentId,
            });
            await updateDoc("users", user.uid, {
              subscriptionPlan: "pro",
              subscriptionStatus: "active",
              isPremium: true,
              currentTier: "Premium",
              profile: {
                ...user.profile,
                isPremium: true,
                currentTier: "Premium",
              },
            });

            await createAuditLog(user.uid, business?.id || "none", "SUBSCRIPTION_UPGRADE", { plan: "pro", amount: 499 });
            await createNotification(
              user.uid,
              "Pro Membership Unlocked",
              "Success! Your business profile has been upgraded to Pro. Enjoy full web workspace database controls.",
              "security"
            );

            alert("Payment Successful! Your workspace has been upgraded to Pro. Please wait for page reload.");
            window.location.reload();
          } catch (err: any) {
            console.error(err);
            alert("Payment Verification Failed: " + (err.message || "Unknown error"));
            setPaying(false);
            setShowCheckout(false);
          }
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on("payment.failed", (err: any) => {
        console.error("Razorpay payment failed:", err);
        alert("Payment Failed. Please try again.");
        setPaying(false);
        setShowCheckout(false);
      });
      rzp.open();
    } catch (err: any) {
      console.error(err);
      alert("Could not start checkout: " + (err.message || "Unknown error"));
      setPaying(false);
      setShowCheckout(false);
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
      </div>
    );
  }

  const isPro = user?.subscriptionPlan === "pro" || user?.subscriptionPlan === "admin";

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
              {user?.subscriptionPlan || "free"} Plan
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
                onClick={handleUpgradePayment}
                disabled={paying}
                className="w-full h-11 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-2"
              >
                {paying ? "Opening Checkout..." : "Pay ₹499 & Upgrade"}
              </button>
            </div>

            <p className="text-[9px] text-neutral-400 text-center mt-4">
              Secured by Razorpay. You will be redirected to Razorpay's payment gateway.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
