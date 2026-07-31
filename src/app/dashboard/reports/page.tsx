"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { listenToCollection } from "@/lib/db";
import { 
  FileText, 
  Download, 
  Printer, 
  TrendingUp, 
  TrendingDown, 
  ShieldAlert, 
  Layers,
  Sparkles
} from "lucide-react";

export default function ReportsPage() {
  const { user, business, activeKhata } = useAuth();
  const isPro = user?.subscriptionPlan === "pro" || user?.subscriptionPlan === "admin";

  const [transactions, setTransactions] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [monthlyLogs, setMonthlyLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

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
      (txData) => {
        setTransactions(txData);

        // Group transactions into months
        const monthsMap: Record<string, { month: string; income: number; expense: number; credit: number; debit: number }> = {};
        
        txData.forEach(tx => {
          const mKey = tx.date ? tx.date.substring(0, 7) : new Date(tx.createdAt || tx.updatedAtClient).toISOString().substring(0, 7); // YYYY-MM
          const amt = Number(tx.amount || 0);

          if (!monthsMap[mKey]) {
            monthsMap[mKey] = { month: mKey, income: 0, expense: 0, credit: 0, debit: 0 };
          }

          if (tx.isUdhaar) {
            if (tx.isCredit) {
              monthsMap[mKey].debit += amt;
            } else {
              monthsMap[mKey].credit += amt;
            }
          } else {
            if (tx.isCredit) {
              monthsMap[mKey].income += amt;
            } else {
              monthsMap[mKey].expense += amt;
            }
          }
        });

        const compiled = Object.values(monthsMap).sort((a, b) => b.month.localeCompare(a.month));
        setMonthlyLogs(compiled);
      }
    );

    const unsubCust = listenToCollection<any>(
      `users/${user.uid}/contacts`,
      [{ field: "khataId", op: "==", value: activeKhata.id }],
      (custData) => {
        setCustomers(custData);
      }
    );

    setLoading(false);

    return () => {
      unsubTx();
      unsubCust();
    };
  }, [user, activeKhata]);

  // Export functions (Pro only)
  const triggerCSVExport = (type: "customers" | "transactions") => {
    if (!isPro) {
      alert("Upgrade required.");
      return;
    }

    let csvContent = "";
    let fileName = "";
    const ledgerName = activeKhata?.name || business?.businessName || "ledger";

    if (type === "customers") {
      fileName = `${ledgerName.replace(/\s+/g, "_")}_customers_ledger.csv`;
      csvContent = "Customer Name,Phone,Email,Address,Total Credit (Udhar Given),Total Debit (Received),Outstanding Balance\n";
      customers.forEach(c => {
        const cName = c.name || c.customerName || "";
        const cCredit = c.totalGave !== undefined ? c.totalGave : (c.totalCredit !== undefined ? c.totalCredit : 0);
        const cDebit = c.totalGot !== undefined ? c.totalGot : (c.totalDebit !== undefined ? c.totalDebit : 0);
        csvContent += `"${cName}","${c.phone || ""}","${c.email || ""}","${c.address || ""}",${cCredit},${cDebit},${c.balance || 0}\n`;
      });
    } else {
      fileName = `${ledgerName.replace(/\s+/g, "_")}_transactions_log.csv`;
      csvContent = "Transaction ID,Type,Amount (INR),Description,Date,Created At\n";
      transactions.forEach(t => {
        const mappedType = t.isUdhaar ? (t.isCredit ? "debit" : "credit") : (t.isCredit ? "income" : "expense");
        csvContent += `"${t.id || t.transactionId}","${mappedType}",${t.amount},"${(t.description || "").replace(/"/g, '""')}","${t.date}","${t.createdAt || t.updatedAtClient || ""}"\n`;
      });
    }

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", fileName);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerExcelMock = () => {
    if (!isPro) return;
    const ledgerName = activeKhata?.name || business?.businessName || "ledger";
    let tsvContent = "FINVO BUSINESS LEDGER REPORT\n";
    tsvContent += `Business Ledger: ${ledgerName}\n`;
    tsvContent += `Date Generated: ${new Date().toLocaleDateString()}\n\n`;
    tsvContent += "Month\tTotal Cash Sales (Income)\tTotal Operating Expenses\tNet Profit Margin\n";
    
    monthlyLogs.forEach(log => {
      const net = log.income - log.expense;
      tsvContent += `${log.month}\tINR ${log.income}\tINR ${log.expense}\tINR ${net}\n`;
    });

    const blob = new Blob([tsvContent], { type: "application/vnd.ms-excel;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `${ledgerName.replace(/\s+/g, "_")}_financial_sheets.xls`);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const triggerPDFPrint = () => {
    if (!isPro) return;
    window.print();
  };

  // Calculations
  const totalDuesOut = customers.reduce((acc, c) => acc + Number(c.balance || 0), 0);
  const totalExpense = transactions
    .filter(t => !t.isUdhaar && !t.isCredit)
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);
  const totalIncome = transactions
    .filter(t => t.isCredit)
    .reduce((acc, t) => acc + Number(t.amount || 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Business Reports</h1>
          <p className="text-xs text-neutral-400 mt-0.5 font-medium">Export statement journals and audit ledger statistics</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => triggerCSVExport("transactions")}
            disabled={!isPro}
            className={`h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
              isPro
                ? "bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-700"
                : "bg-neutral-100 border-neutral-200 text-neutral-300 cursor-not-allowed"
            }`}
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
          <button
            onClick={triggerExcelMock}
            disabled={!isPro}
            className={`h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
              isPro
                ? "bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-700"
                : "bg-neutral-100 border-neutral-200 text-neutral-300 cursor-not-allowed"
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Export Excel
          </button>
          <button
            onClick={triggerPDFPrint}
            disabled={!isPro}
            className={`h-9 px-4 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
              isPro
                ? "bg-neutral-950 border-neutral-900 hover:bg-neutral-800 text-white shadow-sm"
                : "bg-neutral-100 border-neutral-200 text-neutral-300 cursor-not-allowed"
            }`}
          >
            <Printer className="w-3.5 h-3.5" />
            Print statement PDF
          </button>
        </div>
      </div>

      {/* Free Plan Pro Indicator Banner */}
      {!isPro && (
        <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex items-start gap-3 print:hidden">
          <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="text-xs font-bold text-amber-900">Advanced Reports Locked</h4>
            <p className="text-[11px] text-amber-700 mt-1 leading-normal">
              You are signed in with a Free Tier account. Reports exports in PDF, CSV, and Excel are restricted to Pro plans. Use the top **Sandbox selector** to test Pro privileges, or upgrade under settings.
            </p>
          </div>
        </div>
      )}

      {/* Core Report Visual Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Active Outstanding Credits</span>
            <TrendingDown className="w-4.5 h-4.5 text-amber-500" />
          </div>
          <h3 className="text-xl font-bold">₹{totalDuesOut.toLocaleString()}</h3>
          <p className="text-[10px] text-neutral-400 mt-1.5">Dues owed by customers across active ledger tabs.</p>
        </div>
        <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Total Logged Income</span>
            <TrendingUp className="w-4.5 h-4.5 text-emerald-500" />
          </div>
          <h3 className="text-xl font-bold">₹{totalIncome.toLocaleString()}</h3>
          <p className="text-[10px] text-neutral-400 mt-1.5">Includes direct cash sales and ledger settlement receipts.</p>
        </div>
        <div className="bg-white border border-neutral-200 p-5 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest">Cumulative Expenses</span>
            <TrendingDown className="w-4.5 h-4.5 text-rose-500" />
          </div>
          <h3 className="text-xl font-bold text-rose-600">₹{totalExpense.toLocaleString()}</h3>
          <p className="text-[10px] text-neutral-400 mt-1.5">Log of purchases, utility bills, rent, and overheads.</p>
        </div>
      </div>

      {/* Monthly Statements Breakdowns */}
      <div className="bg-white border border-neutral-200/80 rounded-2xl p-6 shadow-sm">
        <h3 className="text-sm font-bold text-neutral-800 mb-6">Calendar Month Breakdown</h3>
        {!activeKhata ? (
          <div className="py-8 text-center max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h4 className="text-xs font-bold text-neutral-800">Ledger Book Required</h4>
            <p className="text-[10px] text-neutral-400 leading-normal">
              Select or configure a ledger book under settings/header to generate monthly reports.
            </p>
            <a
              href="/dashboard/settings"
              className="inline-flex h-8 px-4 items-center justify-center rounded-xl bg-neutral-950 text-white hover:bg-neutral-800 text-[10px] font-semibold"
            >
              Configure Settings
            </a>
          </div>
        ) : loading ? (
          <div className="h-40 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
          </div>
        ) : monthlyLogs.length === 0 ? (
          <div className="py-8 text-center text-xs text-neutral-400">
            No monthly transaction history logged for this business.
          </div>
        ) : (
          <div className="border border-neutral-100 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-100 text-neutral-400 font-bold">
                  <th className="p-3">Calendar Month</th>
                  <th className="p-3 text-right">Direct Sales (Income)</th>
                  <th className="p-3 text-right">Operating Expenses</th>
                  <th className="p-3 text-right">Credits Issued</th>
                  <th className="p-3 text-right">Credits Recovered</th>
                  <th className="p-3 text-right">Net Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 font-medium text-neutral-800">
                {monthlyLogs.map((log) => {
                  const netProfit = log.income - log.expense;
                  return (
                    <tr key={log.month} className="hover:bg-neutral-50/50">
                      <td className="p-3 font-bold">{log.month}</td>
                      <td className="p-3 text-right text-emerald-600">₹{log.income.toLocaleString()}</td>
                      <td className="p-3 text-right text-rose-600">₹{log.expense.toLocaleString()}</td>
                      <td className="p-3 text-right text-amber-600">₹{log.credit.toLocaleString()}</td>
                      <td className="p-3 text-right text-emerald-600">₹{log.debit.toLocaleString()}</td>
                      <td className={`p-3 text-right font-bold ${netProfit >= 0 ? "text-neutral-900" : "text-rose-600"}`}>
                        ₹{netProfit.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
}
