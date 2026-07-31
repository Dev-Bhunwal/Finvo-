"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  listenToCollection, 
  insertDoc, 
  updateDoc, 
  removeDoc, 
  createAuditLog,
  createNotification 
} from "@/lib/db";
import { 
  Search, 
  Plus, 
  Edit3, 
  Trash2, 
  X, 
  ShieldAlert, 
  Sparkles,
  ArrowRight,
  TrendingDown
} from "lucide-react";

export default function CustomersPage() {
  const { user, activeKhata } = useAuth();
  const isPro = user?.subscriptionPlan === "pro" || user?.subscriptionPlan === "admin";

  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "settled">("all");

  // CRUD Modals state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedCust, setSelectedCust] = useState<any>(null);

  // Form states
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  // Helper to construct contact ID
  const getContactId = (khataId: string, nameStr: string) => {
    const normalized = nameStr.trim().replace(/\//g, '_').toLowerCase();
    return `${khataId}__${normalized}`;
  };

  // Subscriptions to database
  useEffect(() => {
    if (!user || !activeKhata) {
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsub = listenToCollection<any>(
      `users/${user.uid}/contacts`,
      [{ field: "khataId", op: "==", value: activeKhata.id }],
      (data) => {
        setCustomers(data);
        setLoading(false);
      }
    );

    return () => unsub();
  }, [user, activeKhata]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPro || !activeKhata) return; // Guard

    if (!name || !phone) {
      alert("Name and Phone are required.");
      return;
    }

    const contactId = getContactId(activeKhata.id, name);
    const newCust = {
      id: contactId,
      customerId: contactId,
      khataId: activeKhata.id,
      name,
      customerName: name, // for backward compatibility
      phone,
      email: email || "",
      address: address || "",
      balance: 0,
      totalGot: 0,
      totalGave: 0,
      hasUnsettledUdhaar: false,
      lastTransaction: new Date().toISOString(),
      updatedAtClient: new Date().toISOString()
    };

    await insertDoc(`users/${user.uid}/contacts`, contactId, newCust);
    await createAuditLog(user.uid, activeKhata.id, "CREATE_CUSTOMER", { customerName: name, phone });
    await createNotification(user.uid, "Customer Added", `Customer "${name}" has been added to your ledger list.`, "announcement");
    
    // Clear
    setName("");
    setPhone("");
    setEmail("");
    setAddress("");
    setShowAddModal(false);
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPro || !selectedCust || !activeKhata) return;

    const contactId = selectedCust.id || selectedCust.customerId;
    const updated = {
      name,
      customerName: name,
      phone,
      email,
      address,
      updatedAtClient: new Date().toISOString()
    };

    await updateDoc(`users/${user.uid}/contacts`, contactId, updated);
    await createAuditLog(user.uid, activeKhata.id, "UPDATE_CUSTOMER", { customerId: contactId, customerName: name });
    
    // Clear
    setSelectedCust(null);
    setShowEditModal(false);
  };

  const handleDeleteSubmit = async () => {
    if (!isPro || !selectedCust || !activeKhata) return;

    const contactId = selectedCust.id || selectedCust.customerId;
    await removeDoc(`users/${user.uid}/contacts`, contactId);
    await createAuditLog(user.uid, activeKhata.id, "DELETE_CUSTOMER", { customerId: contactId, customerName: selectedCust.name || selectedCust.customerName });
    
    setSelectedCust(null);
    setShowDeleteModal(false);
  };

  const openEdit = (c: any) => {
    setSelectedCust(c);
    setName(c.name || c.customerName || "");
    setPhone(c.phone || "");
    setEmail(c.email || "");
    setAddress(c.address || "");
    setShowEditModal(true);
  };

  const openDelete = (c: any) => {
    setSelectedCust(c);
    setShowDeleteModal(true);
  };

  // Filter computation
  const filteredCustomers = customers.filter(c => {
    const cName = c.name || c.customerName || "";
    const matchesSearch = 
      cName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.phone && c.phone.includes(searchQuery));

    const bal = Number(c.balance || 0);
    const matchesStatus = 
      statusFilter === "all" ||
      (statusFilter === "pending" && bal > 0) ||
      (statusFilter === "settled" && bal === 0);

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Customers Ledger</h1>
          <p className="text-xs text-neutral-400 mt-0.5">Manage credit accounts and log WhatsApp reminders</p>
        </div>
        
        <button
          onClick={() => {
            if (isPro) {
              setName(""); setPhone(""); setEmail(""); setAddress("");
              setShowAddModal(true);
            } else {
              alert("Restricted: Free accounts are read-only on the Web. Upgrade to Pro in Settings or select Pro Sandbox Role in top header.");
            }
          }}
          className={`h-10 px-5 rounded-full inline-flex items-center gap-2 text-xs font-semibold shadow-sm transition-all ${
            isPro 
              ? "bg-neutral-950 text-white hover:bg-neutral-800" 
              : "bg-neutral-100 text-neutral-400 cursor-not-allowed border border-neutral-200"
          }`}
        >
          <Plus className="w-4 h-4" />
          Add Customer
        </button>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 border border-neutral-200/80 rounded-2xl shadow-sm">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 h-10 border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-900 text-xs font-medium"
            placeholder="Search by merchant customer name or phone..."
          />
        </div>
        <div className="flex gap-2 w-full sm:w-auto">
          {["all", "pending", "settled"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st as any)}
              className={`h-10 px-4 text-xs font-semibold rounded-xl border transition-all capitalize flex-1 sm:flex-none ${
                statusFilter === st
                  ? "bg-neutral-950 text-white border-neutral-900 shadow-sm"
                  : "bg-white text-neutral-500 border-neutral-200 hover:text-neutral-950"
              }`}
            >
              {st} Dues
            </button>
          ))}
        </div>
      </div>

      {/* Free Plan Pro Indicator Banner */}
      {!isPro && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-amber-900">Read-Only Session Mode</h4>
            <p className="text-[11px] text-amber-700 mt-1 leading-normal">
              You are signed in with a Free Tier account. Free users can read ledgers and transactions but cannot add, edit, or delete records. Switch your role using the top **Sandbox selector** for evaluation, or upgrade under settings.
            </p>
          </div>
        </div>
      )}

      {/* Customers Table */}
      {!activeKhata ? (
        <div className="bg-white border border-neutral-200/80 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-neutral-800">Ledger Book Required</h3>
          <p className="text-xs text-neutral-400 leading-normal">
            You need to set up or select a ledger book before viewing customer accounts.
          </p>
        </div>
      ) : loading ? (
        <div className="h-40 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
        </div>
      ) : filteredCustomers.length === 0 ? (
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-12 text-center text-xs text-neutral-400">
          No ledger customer accounts match your search parameters.
        </div>
      ) : (
        <div className="border border-neutral-200 rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-400 font-bold">
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Mobile & Location</th>
                  <th className="p-4 text-right">Credit (Gave)</th>
                  <th className="p-4 text-right">Debit (Got)</th>
                  <th className="p-4 text-right">Net Balance</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium">
                {filteredCustomers.map((c) => {
                  const bal = Number(c.balance || 0);
                  const custKey = c.id || c.customerId;
                  return (
                    <tr key={custKey} className="hover:bg-neutral-50/50">
                      <td className="p-4">
                        <div className="font-bold text-neutral-950">{c.name || c.customerName}</div>
                        <div className="text-[10px] text-neutral-400 truncate max-w-[140px]">{c.email || "No email"}</div>
                      </td>
                      <td className="p-4 text-neutral-600">
                        <div>{c.phone}</div>
                        <div className="text-[10px] text-neutral-400 truncate max-w-[180px]">{c.address || "No address"}</div>
                      </td>
                      <td className="p-4 text-right text-neutral-500">₹{(c.totalGave || c.totalCredit || 0).toLocaleString()}</td>
                      <td className="p-4 text-right text-neutral-500">₹{(c.totalGot || c.totalDebit || 0).toLocaleString()}</td>
                      <td className={`p-4 text-right font-bold ${bal > 0 ? "text-amber-600" : "text-emerald-600"}`}>
                        {bal > 0 ? `₹${bal.toLocaleString()} Due` : "Settled"}
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => {
                              if (isPro) openEdit(c);
                              else alert("Upgrade to Pro to edit details");
                            }}
                            className={`p-1.5 rounded-lg border border-neutral-200 hover:bg-neutral-50 transition-colors ${
                              isPro ? "text-neutral-600 hover:text-neutral-900" : "text-neutral-300 cursor-not-allowed"
                            }`}
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (isPro) openDelete(c);
                              else alert("Upgrade to Pro to remove customer records");
                            }}
                            className={`p-1.5 rounded-lg border border-neutral-200 hover:bg-rose-50 transition-colors ${
                              isPro ? "text-rose-600 hover:border-rose-100" : "text-neutral-300 cursor-not-allowed"
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------------- MODALS (ADD, EDIT, DELETE) ---------------- */}
      {/* Add Customer Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="bg-white border border-neutral-200 w-full max-w-md rounded-3xl p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-3 border-b border-neutral-100 mb-5">
              <h3 className="text-sm font-bold text-neutral-900">Add New Customer Ledger</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-neutral-100 rounded-lg">
                <X className="w-4 h-4 text-neutral-500" />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Customer Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  placeholder="Rahul Verma"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  placeholder="+91 98888 77777"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Email (Optional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  placeholder="rahul@example.com"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Physical Address (Optional)</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  placeholder="Flat 402, Delhi"
                />
              </div>
              <button
                type="submit"
                className="w-full h-10 mt-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
              >
                Create Ledger Account
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Customer Modal */}
      {showEditModal && selectedCust && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowEditModal(false)} />
          <div className="bg-white border border-neutral-200 w-full max-w-md rounded-3xl p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-3 border-b border-neutral-100 mb-5">
              <h3 className="text-sm font-bold text-neutral-900">Edit Customer Information</h3>
              <button onClick={() => setShowEditModal(false)} className="p-1 hover:bg-neutral-100 rounded-lg">
                <X className="w-4 h-4 text-neutral-500" />
              </button>
            </div>
            
            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Customer Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Physical Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                />
              </div>
              <button
                type="submit"
                className="w-full h-10 mt-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
              >
                Save Profile Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Customer Modal */}
      {showDeleteModal && selectedCust && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <div className="bg-white border border-neutral-200 w-full max-w-sm rounded-3xl p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-900 mb-2">Delete Ledger Account?</h3>
            <p className="text-xs text-neutral-500 leading-normal">
              Are you sure you want to delete the ledger account for **{selectedCust.customerName}**? All debit/credit balances will be archived and deleted.
            </p>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 h-9 rounded-xl border border-neutral-200 hover:bg-neutral-50 text-xs font-bold text-neutral-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteSubmit}
                className="flex-1 h-9 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shadow-sm"
              >
                Delete Ledger
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
