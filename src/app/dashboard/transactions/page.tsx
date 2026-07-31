"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { 
  listenToCollection, 
  fetchCollection, 
  insertDoc, 
  removeDoc, 
  createAuditLog,
  createNotification 
} from "@/lib/db";
import { 
  Search, 
  Plus, 
  Trash2, 
  X, 
  TrendingUp, 
  TrendingDown, 
  Users, 
  Calendar,
  ShieldAlert
} from "lucide-react";

export default function TransactionsPage() {
  const { user, activeKhata } = useAuth();
  const isPro = user?.subscriptionPlan === "pro" || user?.subscriptionPlan === "admin";

  const [transactions, setTransactions] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<"all" | "credit" | "debit" | "income" | "expense">("all");

  // CRUD state
  const [showAddModal, setShowAddModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedTx, setSelectedTx] = useState<any>(null);

  // Form fields
  const [txType, setTxType] = useState<"credit" | "debit" | "income" | "expense">("credit");
  const [customerId, setCustomerId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // Load database
  useEffect(() => {
    if (!user || !activeKhata) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const unsubTx = listenToCollection<any>(
      `users/${user.uid}/khatas/${activeKhata.id}/transactions`,
      [],
      (data) => {
        setTransactions(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }
    );

    const unsubCust = listenToCollection<any>(
      `users/${user.uid}/contacts`,
      [{ field: "khataId", op: "==", value: activeKhata.id }],
      (data) => {
        setCustomers(data);
      }
    );

    setLoading(false);

    return () => {
      unsubTx();
      unsubCust();
    };
  }, [user, activeKhata]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPro || !activeKhata) return;

    const amtNum = Number(amount);
    if (!amtNum || amtNum <= 0) {
      alert("Please enter a valid amount.");
      return;
    }

    if ((txType === "credit" || txType === "debit") && !customerId) {
      alert("Please select a customer for ledger transactions.");
      return;
    }

    const transactionId = "tx_" + Math.random().toString(36).substring(2, 11);
    const isGot = (txType === "debit" || txType === "income"); // true = Got (Received), false = Gave (Lent/Paid)
    const isUdhaar = (txType === "credit" || txType === "debit");
    const matchedCust = isUdhaar ? customers.find(c => c.id === customerId || c.customerId === customerId) : null;

    const newTx = {
      id: transactionId,
      transactionId,
      khataId: activeKhata.id,
      name: isUdhaar ? (matchedCust?.name || matchedCust?.customerName || "Customer") : "Direct Shop Entry",
      amount: amtNum,
      date,
      isCredit: isGot,
      phone: isUdhaar ? (matchedCust?.phone || "") : "",
      description: description || `${txType.toUpperCase()} entry`,
      isCleared: !isUdhaar,
      isUdhaar,
      updatedAtClient: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    // Safe DB insert triggers auto customer balance math
    await insertDoc(`users/${user.uid}/khatas/${activeKhata.id}/transactions`, transactionId, newTx);
    await createAuditLog(user.uid, activeKhata.id, "CREATE_TRANSACTION", { transactionId, type: txType, amount: amtNum });
    
    // Add real-time alerts for customer dues reminder
    if (txType === "credit") {
      if (matchedCust) {
        await createNotification(
          user.uid,
          "Ledger Outstanding Dues",
          `Recorded a credit of ₹${amtNum.toLocaleString()} to "${matchedCust.name || matchedCust.customerName}". Outstanding balance increased.`,
          "due_balance"
        );
      }
    } else {
      await createNotification(user.uid, "Transaction Logged", `Logged a direct ${txType} entry of ₹${amtNum.toLocaleString()}.`, "announcement");
    }

    // Clear
    setAmount("");
    setDescription("");
    setCustomerId("");
    setShowAddModal(false);
  };

  const handleDeleteSubmit = async () => {
    if (!isPro || !selectedTx || !activeKhata) return;

    const txId = selectedTx.id || selectedTx.transactionId;
    await removeDoc(`users/${user.uid}/khatas/${activeKhata.id}/transactions`, txId, activeKhata.id);
    await createAuditLog(user.uid, activeKhata.id, "DELETE_TRANSACTION", { transactionId: txId, type: selectedTx.type || "unknown", amount: selectedTx.amount });
    
    setSelectedTx(null);
    setShowDeleteModal(false);
  };

  // Filter computations
  const filteredTransactions = transactions.filter(t => {
    const desc = t.description || "";
    const matchesSearch = desc.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Map fields back to UI types
    let txTypeStr = "";
    if (t.isUdhaar) {
      txTypeStr = t.isCredit ? "debit" : "credit";
    } else {
      txTypeStr = t.isCredit ? "income" : "expense";
    }

    const matchesType = typeFilter === "all" || txTypeStr === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Transactions</h1>
          <p className="text-xs text-neutral-400 mt-0.5 font-medium">Record and balance your cash book journal ledger</p>
        </div>

        <button
          onClick={() => {
            if (isPro) {
              setAmount(""); setDescription(""); setCustomerId("");
              setShowAddModal(true);
            } else {
              alert("Restricted: Upgrade to Pro or switch to Pro role in header sandbox to log entries.");
            }
          }}
          className={`h-10 px-5 rounded-full inline-flex items-center gap-2 text-xs font-semibold shadow-sm transition-all ${
            isPro
              ? "bg-neutral-950 text-white hover:bg-neutral-800"
              : "bg-neutral-100 text-neutral-400 cursor-not-allowed border border-neutral-200"
          }`}
        >
          <Plus className="w-4 h-4" />
          Add Transaction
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
            placeholder="Search by description keywords..."
          />
        </div>
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          {["all", "credit", "debit", "income", "expense"].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t as any)}
              className={`h-10 px-3.5 text-xs font-semibold rounded-xl border transition-all capitalize flex-1 sm:flex-none ${
                typeFilter === t
                  ? "bg-neutral-950 text-white border-neutral-900 shadow-sm"
                  : "bg-white text-neutral-500 border-neutral-200 hover:text-neutral-950"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Free user notice */}
      {!isPro && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-amber-900">Read-Only Session Mode</h4>
            <p className="text-[11px] text-amber-700 mt-1 leading-normal">
              You are signed in with a Free Tier account. Free users can read transactions but cannot create or delete records. Switch your role using the top **Sandbox selector** for evaluation, or upgrade under settings.
            </p>
          </div>
        </div>
      )}
      {/* Transactions list */}
      {!activeKhata ? (
        <div className="bg-white border border-neutral-200/80 rounded-3xl p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-bold text-neutral-800">Ledger Book Required</h3>
          <p className="text-xs text-neutral-400 leading-normal">
            Please configure or select a ledger book first to enable transaction log sheets.
          </p>
        </div>
      ) : loading ? (
        <div className="h-40 flex items-center justify-center">
          <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
        </div>
      ) : filteredTransactions.length === 0 ? (
        <div className="bg-white border border-neutral-200/80 rounded-2xl p-12 text-center text-xs text-neutral-400">
          No transactions match your search parameters.
        </div>
      ) : (
        <div className="border border-neutral-200 rounded-2xl bg-white shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-neutral-400 font-bold">
                  <th className="p-4">Type</th>
                  <th className="p-4">Customer Relation</th>
                  <th className="p-4">Description</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Amount</th>
                  <th className="p-4 text-center">Delete</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium">
                {filteredTransactions.map((tx) => {
                  const relativeCust = customers.find(c => c.id === tx.customerId || c.customerId === tx.customerId);
                  const txKey = tx.id || tx.transactionId;
                  
                  // Map fields back to UI types
                  let mappedType = "";
                  if (tx.isUdhaar) {
                    mappedType = tx.isCredit ? "debit" : "credit";
                  } else {
                    mappedType = tx.isCredit ? "income" : "expense";
                  }
                  
                  let badgeStyle = "bg-neutral-100 text-neutral-700";
                  if (mappedType === "credit") badgeStyle = "bg-amber-50 border border-amber-200 text-amber-800";
                  if (mappedType === "debit") badgeStyle = "bg-emerald-50 border border-emerald-200 text-emerald-800";
                  if (mappedType === "income") badgeStyle = "bg-emerald-50 border border-emerald-200 text-emerald-800";
                  if (mappedType === "expense") badgeStyle = "bg-rose-50 border border-rose-200 text-rose-800";

                  const displayCustName = relativeCust ? (relativeCust.name || relativeCust.customerName) : (tx.isUdhaar ? tx.name : null);

                  return (
                    <tr key={txKey} className="hover:bg-neutral-50/50">
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${badgeStyle}`}>
                          {mappedType}
                        </span>
                      </td>
                      <td className="p-4 text-neutral-800 font-bold">
                        {displayCustName ? displayCustName : <span className="text-neutral-400">— Direct Shop</span>}
                      </td>
                      <td className="p-4 text-neutral-600 max-w-[200px] truncate">{tx.description}</td>
                      <td className="p-4 text-neutral-500">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-neutral-400" />
                          {tx.date}
                        </div>
                      </td>
                      <td className={`p-4 text-right font-bold text-sm ${
                        mappedType === "income" || mappedType === "debit" ? "text-emerald-600" : "text-neutral-900"
                      }`}>
                        ₹{Number(tx.amount).toLocaleString()}
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => {
                            if (isPro) {
                              setSelectedTx(tx);
                              setShowDeleteModal(true);
                            } else {
                              alert("Restricted: Upgrade to Pro");
                            }
                          }}
                          className={`p-1.5 rounded-lg border border-neutral-200 hover:bg-rose-50 transition-colors ${
                            isPro ? "text-rose-600 hover:border-rose-100" : "text-neutral-300 cursor-not-allowed"
                          }`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ---------------- MODALS ---------------- */}
      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="bg-white border border-neutral-200 w-full max-w-md rounded-3xl p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center pb-3 border-b border-neutral-100 mb-5">
              <h3 className="text-sm font-bold text-neutral-900">Add New Entry</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 hover:bg-neutral-100 rounded-lg">
                <X className="w-4 h-4 text-neutral-500" />
              </button>
            </div>
            
            <form onSubmit={handleAddSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Transaction Type</label>
                <select
                  value={txType}
                  onChange={(e) => setTxType(e.target.value as any)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-bold"
                >
                  <option value="credit">Credit (Udhar Given)</option>
                  <option value="debit">Debit (Payment Received)</option>
                  <option value="income">Direct Income (Retail Cash Sales)</option>
                  <option value="expense">Expense (Shop Rent, Bills)</option>
                </select>
              </div>

              {(txType === "credit" || txType === "debit") && (
                <div>
                  <label className="text-xs font-bold text-neutral-500 block mb-1">Select Customer *</label>
                  <select
                    required
                    value={customerId}
                    onChange={(e) => setCustomerId(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  >
                    <option value="">-- Select Customer Ledger --</option>
                    {customers.map((c) => {
                      const cId = c.id || c.customerId;
                      return (
                        <option key={cId} value={cId}>
                          {c.name || c.customerName} ({c.phone})
                        </option>
                      );
                    })}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-neutral-500 block mb-1">Amount (INR) *</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-semibold"
                    placeholder="₹500"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-neutral-500 block mb-1">Entry Date *</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-neutral-500 block mb-1">Description / Memo</label>
                <input
                  type="text"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 text-xs border border-neutral-200 rounded-xl focus:outline-none focus:border-neutral-950 font-medium"
                  placeholder="Denim Jackets Wholesale, UPI payment, electricity bill"
                />
              </div>

              <button
                type="submit"
                className="w-full h-10 mt-2 bg-neutral-950 hover:bg-neutral-800 text-white text-xs font-bold rounded-xl shadow-md transition-colors"
              >
                Log Ledger Entry
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Delete Transaction Modal */}
      {showDeleteModal && selectedTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-neutral-900/40 backdrop-blur-sm" onClick={() => setShowDeleteModal(false)} />
          <div className="bg-white border border-neutral-200 w-full max-w-sm rounded-3xl p-6 shadow-xl relative z-10 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-sm font-bold text-neutral-900 mb-2">Delete Ledger Entry?</h3>
            <p className="text-xs text-neutral-500 leading-normal">
              Are you sure you want to delete this transaction of **₹{Number(selectedTx.amount).toLocaleString()}** ({selectedTx.type})? This will revert any customer ledger math balances.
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
                Delete Log
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
