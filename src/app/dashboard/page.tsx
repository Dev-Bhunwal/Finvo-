"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { listenToCollection, fetchCollection, insertDoc, createNotification, createAuditLog } from "@/lib/db";
import { 
  TrendingUp, 
  TrendingDown, 
  Users, 
  CreditCard, 
  DollarSign, 
  Calendar,
  Sparkles,
  RefreshCw,
  AlertTriangle,
  Lightbulb,
  ArrowRight
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Legend
} from "recharts";

export default function DashboardPage() {
  const { user, activeKhata } = useAuth();
  
  const [transactions, setTransactions] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [aiInsights, setAiInsights] = useState<any[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [generatingInsight, setGeneratingInsight] = useState(false);

  // Stats calculation holders
  const [stats, setStats] = useState({
    todayIncome: 0,
    todayExpense: 0,
    todayProfit: 0,
    todayCredit: 0,
    todayDebit: 0,
    pendingPayments: 0,
    monthlyRevenue: 0,
    activeCustomersCount: 0
  });

  // Load database subscriptions
  useEffect(() => {
    if (!user || !activeKhata) {
      setLoading(false);
      return;
    }

    setLoading(true);

    // Listen to transactions scoped to active Khata subcollection path
    const unsubTx = listenToCollection<any>(
      `users/${user.uid}/khatas/${activeKhata.id}/transactions`,
      [],
      (data) => {
        setTransactions(data);
      }
    );

    // Listen to contacts (customers) scoped to active Khata
    const unsubCust = listenToCollection<any>(
      `users/${user.uid}/contacts`,
      [{ field: "khataId", op: "==", value: activeKhata.id }],
      (data) => {
        setCustomers(data);
      }
    );

    // Listen to AI Insights scoped to active Khata
    const unsubInsights = listenToCollection<any>(
      `users/${user.uid}/aiInsights`,
      [{ field: "khataId", op: "==", value: activeKhata.id }],
      (data) => {
        setAiInsights(data.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()));
      }
    );

    setLoading(false);

    return () => {
      unsubTx();
      unsubCust();
      unsubInsights();
    };
  }, [user, activeKhata]);

  // Recalculate metrics when collections change
  useEffect(() => {
    const todayStr = new Date().toISOString().split("T")[0];
    const currentMonthStr = new Date().toISOString().substring(0, 7); // YYYY-MM

    let tIncome = 0;
    let tExpense = 0;
    let tCredit = 0;
    let tDebit = 0;
    let mRev = 0;

    transactions.forEach(tx => {
      const isToday = tx.date === todayStr;
      const isThisMonth = tx.date?.startsWith(currentMonthStr);
      const amt = Number(tx.amount || 0);

      if (isToday) {
        if (tx.isCredit) {
          tIncome += amt; // Got (Paisa Mila)
          if (tx.isUdhaar) tDebit += amt; // Outstanding Recovered
        } else {
          tExpense += amt; // Gave (Paisa Diya)
          if (tx.isUdhaar) tCredit += amt; // Outstanding Issued
        }
      }

      if (isThisMonth) {
        if (tx.isCredit) mRev += amt;
      }
    });

    let pending = 0;
    let activeCust = 0;
    customers.forEach(c => {
      const bal = Number(c.balance || 0);
      if (bal > 0) {
        pending += bal;
        activeCust++;
      }
    });

    setStats({
      todayIncome: tIncome,
      todayExpense: tExpense,
      todayProfit: tIncome - tExpense,
      todayCredit: tCredit,
      todayDebit: tDebit,
      pendingPayments: pending,
      monthlyRevenue: mRev,
      activeCustomersCount: activeCust
    });
  }, [transactions, customers]);

  // Generate an AI Insight Simulator
  const triggerAiInsightGenerator = async () => {
    if (!activeKhata || !user) return;
    setGeneratingInsight(true);

    setTimeout(async () => {
      const insightsPool = [
        {
          title: "Supplies Expense Surge",
          description: "Your materials spending has increased by 15% this week compared to last month.",
          type: "warning"
        },
        {
          title: "Payment Collection Delayed",
          description: "Customer Rahul Verma has pending dues for 32 days. Consider sending a WhatsApp reminder.",
          type: "warning"
        },
        {
          title: "Revenue Milestone Met",
          description: "Net sales income has surged, hitting a new weekly milestone of ₹38,200.",
          type: "success"
        },
        {
          title: "Healthy Credit Recovery",
          description: "Outstanding credits dropped by 8% this week as debits are clearing.",
          type: "success"
        }
      ];

      // Pick random
      const selected = insightsPool[Math.floor(Math.random() * insightsPool.length)];
      const insightId = "insight_" + Math.random().toString(36).substring(2, 11);
      
      const newDoc = {
        insightId,
        khataId: activeKhata.id,
        ownerUid: user.uid,
        title: selected.title,
        description: selected.description,
        type: selected.type,
        createdAt: new Date().toISOString()
      };

      await insertDoc(`users/${user.uid}/aiInsights`, insightId, newDoc);
      await createNotification(
        user.uid,
        `AI Intelligence: ${selected.title}`,
        selected.description,
        "announcement"
      );
      await createAuditLog(user.uid, activeKhata.id, "SETTINGS_UPDATE", { ai_trigger: selected.title });
      setGeneratingInsight(false);
    }, 1200);
  };

  // Compile weekly chart items from actual transactions
  const compileChartData = () => {
    // Generate last 7 days keys
    const dataMap: Record<string, { day: string; income: number; expense: number; credit: number }> = {};
    const daysName = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      const dayName = daysName[d.getDay()];
      dataMap[dateStr] = { day: dayName, income: 0, expense: 0, credit: 0 };
    }

    transactions.forEach(tx => {
      if (dataMap[tx.date]) {
        const amt = Number(tx.amount || 0);
        if (tx.isCredit) {
          dataMap[tx.date].income += amt; // Got
        } else {
          dataMap[tx.date].expense += amt; // Gave
          if (tx.isUdhaar) {
            dataMap[tx.date].credit += amt; // Outstanding Udhar
          }
        }
      }
    });

    return Object.keys(dataMap).sort().map(key => dataMap[key]);
  };

  const chartData = compileChartData();

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-neutral-200 border-t-neutral-900 rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    { label: "Today's Income", value: stats.todayIncome, sub: "Direct earnings", color: "text-emerald-600" },
    { label: "Today's Expense", value: stats.todayExpense, sub: "Material expenses", color: "text-rose-600" },
    { label: "Net Day Profit", value: stats.todayProfit, sub: "Income minus expense", color: stats.todayProfit >= 0 ? "text-neutral-900" : "text-rose-600" },
    { label: "Today's Udhar (Given)", value: stats.todayCredit, sub: "Unpaid credit ledger", color: "text-amber-600" },
    { label: "Today's Recovered (Debit)", value: stats.todayDebit, sub: "UPI/Cash collections", color: "text-emerald-600" },
    { label: "Active Pending Credits", value: stats.pendingPayments, sub: "Total outstanding dues", color: "text-amber-600 font-bold" },
    { label: "Monthly Revenue", value: stats.monthlyRevenue, sub: "This calendar month", color: "text-neutral-900" },
    { label: "Active Credit Accounts", value: stats.activeCustomersCount, sub: "Customers with dues", color: "text-neutral-900", isNumber: true }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Dashboard Overview</h1>
          <p className="text-xs text-neutral-400 mt-0.5">Real-time analysis from phone sync logs</p>
        </div>
        <button
          onClick={triggerAiInsightGenerator}
          disabled={generatingInsight}
          className="h-10 px-5 rounded-full bg-neutral-900 text-white hover:bg-neutral-800 text-xs font-semibold inline-flex items-center gap-2 transition-all self-start shadow-sm"
        >
          {generatingInsight ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
          )}
          Trigger AI Intelligence Scan
        </button>
      </div>

      {/* Grid: 8 Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => (
          <div key={idx} className="bg-white border border-neutral-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
            <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">
              {card.label}
            </span>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold tracking-tight ${card.color}`}>
                {card.isNumber ? card.value : `₹${card.value.toLocaleString()}`}
              </span>
            </div>
            <span className="text-[10px] text-neutral-400 mt-1 block">
              {card.sub}
            </span>
          </div>
        ))}
      </div>

      {/* Grid: Recharts Performance Visualizer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm">
          <h3 className="text-sm font-bold text-neutral-800 mb-6">Weekly Cash Flow Trends</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="incomeColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="expenseColor" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                <XAxis dataKey="day" tickLine={false} axisLine={false} style={{ fontSize: 10, fill: "#9ca3af" }} />
                <YAxis tickLine={false} axisLine={false} style={{ fontSize: 10, fill: "#9ca3af" }} />
                <Tooltip contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px", fontSize: 11 }} />
                <Area type="monotone" dataKey="income" stroke="#10b981" fillOpacity={1} fill="url(#incomeColor)" name="Income / Recv" strokeWidth={2} />
                <Area type="monotone" dataKey="expense" stroke="#f43f5e" fillOpacity={1} fill="url(#expenseColor)" name="Expenses" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-800 mb-6">Udhar (Credit) Ledger Ratios</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="day" tickLine={false} axisLine={false} style={{ fontSize: 10, fill: "#9ca3af" }} />
                  <Tooltip contentStyle={{ background: "#fff", border: "1px solid #e5e7eb", borderRadius: "12px", fontSize: 11 }} />
                  <Bar dataKey="credit" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Pending Udhar" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="border-t border-neutral-100 pt-4 mt-4 text-[10px] text-neutral-400 leading-normal">
            Weekly total credits recorded. Keep credits under daily collections ratio to ensure steady cash flow bounds.
          </div>
        </div>
      </div>

      {/* Row: AI Insights Panel */}
      <div className="bg-white border border-neutral-200/80 rounded-3xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
          <h3 className="text-sm font-bold text-neutral-800">AI Business Intelligence Insights</h3>
        </div>

        {aiInsights.length === 0 ? (
          <div className="py-8 text-center text-xs text-neutral-400 border border-dashed border-neutral-200 rounded-2xl">
            No intelligence logs loaded. Click the "Trigger AI Intelligence Scan" button above to evaluate insights recommendations.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiInsights.map((ins) => (
              <div 
                key={ins.insightId}
                className={`p-4 rounded-2xl border flex gap-3 items-start transition-all ${
                  ins.type === "warning"
                    ? "bg-amber-50/20 border-amber-200/70 text-amber-900"
                    : "bg-emerald-50/20 border-emerald-200/70 text-emerald-950"
                }`}
              >
                <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center ${
                  ins.type === "warning"
                    ? "bg-amber-100 text-amber-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}>
                  {ins.type === "warning" ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <Lightbulb className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h4 className="text-xs font-bold">{ins.title}</h4>
                  <p className="text-[11px] text-neutral-500 mt-1 leading-normal">
                    {ins.description}
                  </p>
                  <span className="text-[9px] text-neutral-400 block mt-2">
                    Logged: {new Date(ins.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
