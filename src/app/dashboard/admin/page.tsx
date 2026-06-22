"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  fetchCollection, 
  updateDoc, 
  listenToCollection,
  createAuditLog 
} from "@/lib/db";
import { 
  Users, 
  Shield, 
  Search, 
  Slash, 
  RefreshCw, 
  Send, 
  Activity, 
  DollarSign, 
  ListOrdered 
} from "lucide-react";

export default function AdminPage() {
  const { user, business, broadcastNotification } = useAuth();

  const [usersList, setUsersList] = useState<any[]>([]);
  const [businessesList, setBusinessesList] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Filters & State
  const [userSearch, setUserSearch] = useState("");
  const [logSearch, setLogSearch] = useState("");
  
  // Broadcast fields
  const [bTitle, setBTitle] = useState("");
  const [bMessage, setBMessage] = useState("");
  const [bType, setBType] = useState<"payment_reminder" | "subscription_expiry" | "due_balance" | "announcement" | "security">("announcement");
  const [sendingBroadcast, setSendingBroadcast] = useState(false);

  // Double check admin role authorization
  const isAdmin = user?.subscriptionPlan === "admin";

  useEffect(() => {
    if (!isAdmin) return;

    setLoading(true);

    // Setup active listeners
    const unsubUsers = listenToCollection<any>("users", [], (data) => {
      setUsersList(data);
    });

    const unsubBiz = listenToCollection<any>("businesses", [], (data) => {
      setBusinessesList(data);
    });

    const unsubLogs = listenToCollection<any>("auditLogs", [], (data) => {
      setAuditLogs(data.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()));
    });

    setLoading(false);

    return () => {
      unsubUsers();
      unsubBiz();
      unsubLogs();
    };
  }, [isAdmin]);

  const handleBroadcast = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bTitle || !bMessage) {
      alert("Title and message are required.");
      return;
    }
    setSendingBroadcast(true);

    try {
      await broadcastNotification(bTitle, bMessage, bType);
      alert("Notification broadcast successfully sent to all system users!");
      setBTitle("");
      setBMessage("");
    } catch (e) {
      console.error(e);
      alert("Failed to broadcast.");
    } finally {
      setSendingBroadcast(false);
    }
  };

  const handleUserStatusToggle = async (targetUser: any) => {
    const newStatus = targetUser.subscriptionStatus === "suspended" ? "active" : "suspended";
    await updateDoc("users", targetUser.uid, { subscriptionStatus: newStatus });
    
    if (business) {
      await createAuditLog(user.uid, business.businessId, "USER_SUSPEND", { targetUid: targetUser.uid, newStatus });
    }
  };

  const handleUserPlanToggle = async (targetUser: any) => {
    const newPlan = targetUser.subscriptionPlan === "free" ? "pro" : "free";
    await updateDoc("users", targetUser.uid, { subscriptionPlan: newPlan });
  };

  if (!isAdmin) {
    return (
      <div className="h-full flex flex-col items-center justify-center py-20 text-center">
        <Shield className="w-12 h-12 text-rose-500 mb-4" />
        <h3 className="text-sm font-bold text-neutral-800">Authorization Refused</h3>
        <p className="text-xs text-neutral-400 max-w-sm mt-1 leading-normal">
          This panel is restricted to system administrators. Choose **System Admin** role in the top header sandbox to test admin capabilities.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
      </div>
    );
  }

  // System calculations
  const totalUsers = usersList.length;
  const activeBiz = businessesList.length;
  const proUsersCount = usersList.filter(u => u.subscriptionPlan === "pro").length;
  const revenueEst = proUsersCount * 499;

  // Filtered lists
  const filteredUsers = usersList.filter(u => {
    return (
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.phone.includes(userSearch)
    );
  });

  const filteredLogs = auditLogs.filter(log => {
    return (
      log.action.toLowerCase().includes(logSearch.toLowerCase()) ||
      log.uid.toLowerCase().includes(logSearch.toLowerCase()) ||
      JSON.stringify(log.metadata).toLowerCase().includes(logSearch.toLowerCase())
    );
  });

  return (
    <div className="space-y-8">
      {/* Header section */}
      <div>
        <h1 className="text-2xl font-bold text-neutral-900 flex items-center gap-2">
          <Shield className="w-6 h-6 text-purple-600" />
          Admin Control Panel
        </h1>
        <p className="text-xs text-neutral-400 mt-0.5 font-medium">Manage users, monitor audit trails, and broadcast alerts</p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Registered Users", val: totalUsers, icon: Users, color: "text-neutral-900" },
          { label: "Active Businesses", val: activeBiz, icon: Activity, color: "text-neutral-900" },
          { label: "Premium Pro Users", val: proUsersCount, icon: Shield, color: "text-purple-600" },
          { label: "Estimated Monthly Revenue", val: `₹${revenueEst.toLocaleString()}`, icon: DollarSign, color: "text-emerald-600" }
        ].map((met, idx) => {
          const Icon = met.icon;
          return (
            <div key={idx} className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-sm">
              <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">{met.label}</span>
                <Icon className="w-4 h-4 text-neutral-400" />
              </div>
              <h3 className={`text-xl font-bold ${met.color}`}>{met.val}</h3>
            </div>
          );
        })}
      </div>

      {/* Main split row: User directory & Broadcast */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* User directory */}
        <div className="lg:col-span-8 bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3">
            <h3 className="text-sm font-bold text-neutral-800">User Profiles Manager</h3>
            <div className="relative w-full sm:w-60">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400" />
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                className="w-full pl-9 pr-3 h-8 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 text-[11px]"
                placeholder="Search user profile..."
              />
            </div>
          </div>

          <div className="border border-neutral-100 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-400 font-bold">
                  <th className="p-3">User Details</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-center font-bold">Action Toggles</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium">
                {filteredUsers.map((u) => (
                  <tr key={u.uid} className="hover:bg-neutral-50/50">
                    <td className="p-3">
                      <div className="font-bold text-neutral-900">{u.name}</div>
                      <div className="text-[10px] text-neutral-400">{u.email || u.phone}</div>
                    </td>
                    <td className="p-3">
                      <button 
                        onClick={() => handleUserPlanToggle(u)}
                        className={`px-2 py-0.5 rounded uppercase tracking-wider text-[9px] font-bold ${
                          u.subscriptionPlan === "admin"
                            ? "bg-purple-100 text-purple-800"
                            : u.subscriptionPlan === "pro"
                            ? "bg-neutral-950 text-white"
                            : "bg-neutral-100 text-neutral-500"
                        }`}
                      >
                        {u.subscriptionPlan}
                      </button>
                    </td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        u.subscriptionStatus === "suspended"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}>
                        {u.subscriptionStatus}
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => handleUserStatusToggle(u)}
                        className={`px-3 py-1 rounded-lg border text-[10px] font-bold transition-all ${
                          u.subscriptionStatus === "suspended"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100"
                            : "bg-rose-50 border-rose-200 text-rose-600 hover:bg-rose-100"
                        }`}
                      >
                        {u.subscriptionStatus === "suspended" ? "Activate User" : "Suspend User"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Global Notifications Broadcast */}
        <div className="lg:col-span-4 bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-800 border-b border-neutral-100 pb-3 mb-4">
              Broadcast Notifications Hub
            </h3>
            
            <form onSubmit={handleBroadcast} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-neutral-400 block mb-1">Alert Category</label>
                <select
                  value={bType}
                  onChange={(e: any) => setBType(e.target.value)}
                  className="w-full px-3 py-1.5 text-xs border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-950 font-bold"
                >
                  <option value="announcement">New Announcement</option>
                  <option value="security">Security Alert</option>
                  <option value="payment_reminder">Billing Reminder</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 block mb-1">Headline *</label>
                <input
                  type="text"
                  required
                  value={bTitle}
                  onChange={(e) => setBTitle(e.target.value)}
                  placeholder="e.g. Scheduled System Upgrade"
                  className="w-full px-3 py-1.5 text-xs border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-950 font-medium"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-neutral-400 block mb-1">Message Body *</label>
                <textarea
                  required
                  value={bMessage}
                  onChange={(e) => setBMessage(e.target.value)}
                  placeholder="Broadcast message text..."
                  className="w-full h-20 px-3 py-1.5 text-xs border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-950 font-medium resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sendingBroadcast}
                className="w-full h-9 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-sm"
              >
                <Send className="w-3.5 h-3.5" />
                {sendingBroadcast ? "Broadcasting Alert..." : "Send Announcement"}
              </button>
            </form>
          </div>
          
          <div className="text-[10px] text-neutral-400 border-t border-neutral-100 pt-4 mt-6 leading-normal">
            Broadcast message inserts a real-time record in the `notifications` list for every user registered on the database system.
          </div>
        </div>

      </div>

      {/* Row: Searchable Audit Logs */}
      <div className="bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 pb-3">
          <div className="flex items-center gap-2">
            <ListOrdered className="w-5 h-5 text-neutral-500" />
            <h3 className="text-sm font-bold text-neutral-800">System Activity Audit Logs</h3>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-neutral-400" />
            <input
              type="text"
              value={logSearch}
              onChange={(e) => setLogSearch(e.target.value)}
              className="w-full pl-9 pr-3 h-8 border border-neutral-200 rounded-lg focus:outline-none focus:border-neutral-900 text-[11px]"
              placeholder="Search audit actions or parameters..."
            />
          </div>
        </div>

        <div className="border border-neutral-100 rounded-xl overflow-hidden">
          <div className="max-h-80 overflow-y-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-400 font-bold sticky top-0 z-10">
                  <th className="p-3">Merchant (UID)</th>
                  <th className="p-3">Action Event</th>
                  <th className="p-3">Metadata Info</th>
                  <th className="p-3 text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium">
                {filteredLogs.slice(0, 100).map((log) => (
                  <tr key={log.logId} className="hover:bg-neutral-50/50 text-neutral-700">
                    <td className="p-3 text-neutral-400 font-mono text-[10px]">{log.uid}</td>
                    <td className="p-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${
                        log.action.includes("CREATE")
                          ? "bg-emerald-50 text-emerald-800"
                          : log.action.includes("DELETE") || log.action.includes("SUSPEND")
                          ? "bg-rose-50 text-rose-800"
                          : "bg-neutral-100 text-neutral-700"
                      }`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="p-3 text-neutral-500 font-mono text-[9px] max-w-xs truncate">
                      {JSON.stringify(log.metadata)}
                    </td>
                    <td className="p-3 text-right text-neutral-400 font-mono text-[9px]">
                      {new Date(log.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

    </div>
  );
}
