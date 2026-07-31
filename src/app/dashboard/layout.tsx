"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { 
  Users, 
  CreditCard, 
  FileText, 
  Settings as SettingsIcon, 
  Shield, 
  Bell, 
  Menu, 
  X, 
  LogOut, 
  Sparkles,
  Home,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { 
    user, 
    business, 
    loading, 
    isSimulated, 
    notifications, 
    unreadCount, 
    khatas,
    activeKhata,
    changeActiveKhata,
    changeUserSimulated, 
    logout,
    markNotificationRead 
  } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  // Auth Guard
  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-neutral-200 border-t-neutral-900 animate-spin mb-4" />
        <p className="text-xs text-neutral-400 font-medium tracking-wider">Verifying session token...</p>
      </div>
    );
  }

  const menuItems = [
    { label: "Overview", path: "/dashboard", icon: Home },
    { label: "Customers Ledger", path: "/dashboard/customers", icon: Users },
    { label: "Transactions", path: "/dashboard/transactions", icon: CreditCard },
    { label: "Business Reports", path: "/dashboard/reports", icon: FileText },
    { label: "Business Settings", path: "/dashboard/settings", icon: SettingsIcon },
  ];

  // Add Admin Panel item if user is an admin
  if (user?.subscriptionPlan === "admin") {
    menuItems.push({ label: "Admin Control Panel", path: "/dashboard/admin", icon: Shield });
  }

  const handleNotifClick = async (notif: any) => {
    if (!notif.read) {
      await markNotificationRead(notif.notificationId);
    }
  };

  return (
    <div className="min-h-screen bg-[#fafafa] flex text-neutral-800">
      
      {/* ---------------- NAVIGATION SIDEBAR ---------------- */}
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/20 z-40 lg:hidden backdrop-blur-sm"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 w-64 border-r border-neutral-200/80 bg-white z-40 transition-transform lg:translate-x-0 lg:static flex flex-col justify-between shrink-0 ${
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      }`}>
        <div className="p-6 flex-1 flex flex-col justify-between">
          <div className="space-y-8">
            {/* Header logo */}
            <div className="flex items-center justify-between">
              <Link href="/" className="flex items-center gap-2">
                <img src="/logo.png" alt="Finvo Logo" className="w-8 h-8 rounded-lg object-contain" />
                <span className="font-bold text-xl tracking-tight text-neutral-950">Finvo</span>
              </Link>
              <button onClick={() => setSidebarOpen(false)} className="lg:hidden p-1.5 hover:bg-neutral-100 rounded-lg">
                <X className="w-5 h-5 text-neutral-500" />
              </button>
            </div>

            {/* Menu Items */}
            <nav className="space-y-1">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={idx}
                    href={item.path}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? "bg-neutral-950 text-white shadow-sm"
                        : "text-neutral-500 hover:text-neutral-900 hover:bg-neutral-50"
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Profile details */}
          <div className="border-t border-neutral-100 pt-6 mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <img 
                src={user?.profileImage || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"} 
                alt={user?.name || "User"} 
                className="w-10 h-10 rounded-full border border-neutral-200 object-cover"
              />
              <div className="overflow-hidden">
                <h4 className="text-xs font-bold truncate text-neutral-800">{user?.name || "User"}</h4>
                <span className="text-[10px] text-neutral-400 truncate block capitalize">
                  {user?.subscriptionPlan || "free"} Account
                </span>
              </div>
            </div>

            <button 
              onClick={() => { logout(); router.push("/login"); }}
              className="w-full h-9 rounded-xl border border-neutral-200 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 text-xs font-semibold inline-flex items-center justify-center gap-2 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {/* ---------------- MAIN VIEW AREA ---------------- */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        
        {/* Header Bar */}
        <header className="h-16 border-b border-neutral-200/80 bg-white px-6 flex items-center justify-between sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 hover:bg-neutral-100 rounded-xl">
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h2 className="text-base font-bold text-neutral-900 leading-tight">
                {business ? business.businessName : "General Ledger"}
              </h2>
              {business?.gstNumber && (
                <span className="text-[9px] bg-neutral-100 text-neutral-500 font-semibold px-2 py-0.5 rounded border border-neutral-200 self-start sm:self-center">
                  GST: {business.gstNumber}
                </span>
              )}
              
              {/* Khata selector dropdown */}
              {khatas && khatas.length > 0 && activeKhata && (
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-neutral-300 hidden sm:inline">|</span>
                  <select
                    value={activeKhata.id}
                    onChange={(e) => {
                      const selected = khatas.find(k => k.id === e.target.value);
                      if (selected) changeActiveKhata(selected);
                    }}
                    className="bg-neutral-50 border border-neutral-200 rounded-xl text-[10px] font-extrabold text-neutral-800 px-2 py-0.5 focus:outline-none focus:border-neutral-900 cursor-pointer shadow-sm hover:bg-neutral-100/50 transition-all"
                  >
                    {khatas.map((k) => (
                      <option key={k.id} value={k.id}>
                        📖 {k.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            
            {/* Simulation controls wrapper (sandbox badge) */}
            {isSimulated && user && (
              <div className="flex items-center bg-amber-50/50 border border-amber-200 rounded-full px-2 py-1 gap-1">
                <span className="text-[9px] font-bold text-amber-800 px-1">Sandbox Role:</span>
                <select
                  value={user?.subscriptionPlan || "free"}
                  onChange={(e) => changeUserSimulated(e.target.value as any)}
                  className="bg-white border border-amber-200 rounded text-[9px] font-bold text-amber-800 px-1 py-0.5 focus:outline-none"
                >
                  <option value="free">Free Tier</option>
                  <option value="pro">Pro Plan</option>
                  <option value="admin">System Admin</option>
                </select>
              </div>
            )}

            {/* Premium plan indicators */}
            <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${
              user?.subscriptionPlan === "admin"
                ? "bg-purple-100 text-purple-800"
                : user?.subscriptionPlan === "pro"
                ? "bg-neutral-950 text-white"
                : "bg-neutral-100 text-neutral-500"
            }`}>
              {user?.subscriptionPlan || "free"}
            </span>

            {/* Notification Center */}
            <div className="relative">
              <button 
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className="w-9 h-9 border border-neutral-200 rounded-xl flex items-center justify-center hover:bg-neutral-50 transition-colors relative"
              >
                <Bell className="w-4.5 h-4.5 text-neutral-600" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center text-[9px] font-bold">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification list dropdown */}
              {notifDropdownOpen && (
                <>
                  <div onClick={() => setNotifDropdownOpen(false)} className="fixed inset-0 z-40 bg-transparent" />
                  <div className="absolute right-0 mt-2 w-80 bg-white border border-neutral-200 rounded-2xl shadow-xl z-50 p-4 max-h-[420px] overflow-y-auto">
                    <div className="flex justify-between items-center pb-2 border-b border-neutral-100 mb-3">
                      <span className="text-xs font-bold text-neutral-800">Notifications ({unreadCount} new)</span>
                      {unreadCount > 0 && (
                        <span className="text-[9px] font-medium text-neutral-400">Mark read on click</span>
                      )}
                    </div>
                    {notifications.length === 0 ? (
                      <div className="py-6 text-center text-xs text-neutral-400">
                        No alerts or reminders logged.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {notifications.map((notif) => (
                          <div 
                            key={notif.notificationId}
                            onClick={() => handleNotifClick(notif)}
                            className={`p-2.5 rounded-xl border text-left cursor-pointer transition-all ${
                              notif.read
                                ? "bg-white border-neutral-100 opacity-60 hover:opacity-100"
                                : "bg-neutral-50 border-neutral-200/60 font-semibold"
                            }`}
                          >
                            <div className="flex justify-between items-start gap-1">
                              <span className="text-[11px] font-bold text-neutral-800">{notif.title}</span>
                              <span className="text-[8px] text-neutral-400 shrink-0">
                                {new Date(notif.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                            <p className="text-[10px] text-neutral-500 mt-1 leading-normal">
                              {notif.message}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

          </div>
        </header>

        {/* Content Render Wrapper */}
        <main className="flex-grow p-6 overflow-y-auto min-w-0">
          {children}
        </main>
      </div>

    </div>
  );
}
