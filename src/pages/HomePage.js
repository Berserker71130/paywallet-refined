import React from "react";
import QuickActionCard from "../components/QuickActionCard";
import TransactionRow from "../components/TransactionRow";
import { IoSend, IoReceiptOutline } from "react-icons/io5";
import { FiCreditCard } from "react-icons/fi";
import { LuHistory, LuLayoutGrid, LuRefreshCw } from "react-icons/lu";
import { FaRegMoneyBillAlt } from "react-icons/fa";
import { useAccounts } from "../context/AccountProvider";

const HomePage = () => {
  const { transactions, loading, error } = useAccounts();

  // Sort and slice: Get the most recent 7 activities
  const recentTransactions = [...transactions].reverse().slice(0, 7);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <LuRefreshCw className="animate-spin text-indigo-600 mb-4" size={32} />
        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
          Fetching Activity...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 text-center">
        <div className="inline-flex p-4 bg-rose-50 rounded-2xl text-rose-600 font-bold border border-rose-100">
          Sync Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 bg-[#F8FAFC] min-h-screen space-y-12">
      {/* 1. Quick Actions Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
            <LuLayoutGrid size={20} />
          </div>
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            Quick Actions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <QuickActionCard
            title="Send Money"
            description="Global transfers to 80+ countries"
            icon={
              <IoSend className="group-hover:rotate-12 transition-transform" />
            }
          />
          <QuickActionCard
            title="Invoices"
            description="Manage multi-currency billing"
            icon={<IoReceiptOutline />}
          />
          <QuickActionCard
            title="Virtual Card"
            description="Secure 3D-S online payments"
            icon={<FiCreditCard />}
          />
          <QuickActionCard
            title="Pay Bills"
            description="Utilities and service payments"
            icon={<FaRegMoneyBillAlt />}
          />
        </div>
      </section>

      {/* 2. Recent Transactions Section */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <LuHistory size={20} />
            </div>
            <div>
              <h2 className="text-xl font-black text-slate-900 tracking-tight">
                Recent Activity
              </h2>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                Your latest movements
              </p>
            </div>
          </div>
          <button className="px-4 py-2 text-sm font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
            See all history
          </button>
        </div>

        {/* 3. Transaction Table: The "Ledger" Container */}
        <div className="bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100 overflow-hidden">
          {/* Table Header: Matches the TransactionRow Grid perfectly */}
          <div className="hidden lg:grid grid-cols-12 px-8 py-5 bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">
            <div className="col-span-2">Date & Time</div>
            <div className="col-span-2">Amount</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-4">Narrative</div>
            <div className="col-span-2 text-right pr-8">Status</div>
          </div>

          <div className="divide-y divide-slate-50">
            {recentTransactions.length > 0 ? (
              recentTransactions.map((tx) => (
                <TransactionRow
                  key={tx.id}
                  date={tx.date}
                  time={tx.time}
                  amount={tx.amount}
                  type={tx.type}
                  description={tx.description}
                  status={tx.status}
                />
              ))
            ) : (
              <div className="flex flex-col items-center py-20 bg-white">
                <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-4">
                  <LuHistory size={32} />
                </div>
                <p className="text-slate-400 font-bold text-sm">
                  No recent transactions found.
                </p>
                <button className="mt-4 text-indigo-600 text-xs font-black uppercase tracking-widest hover:underline">
                  Make your first transfer
                </button>
              </div>
            )}
          </div>

          {/* Table Footer: Subtle branding */}
          <div className="px-8 py-4 bg-slate-50/30 text-center">
            <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.3em]">
              End of recent activity
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
