import React, { useState } from "react";
import AccountList from "../components/AccountList";
import BalanceSection from "../components/BalanceSection";
import PromoBanner from "../components/PromoBanner";
import RecommendedCard from "../components/RecommendedCard";
import { FaRegMoneyBillAlt, FaArrowRight } from "react-icons/fa";
import { FiGift } from "react-icons/fi";
import { IoReceiptOutline } from "react-icons/io5";
import { LuSend, LuRefreshCw } from "react-icons/lu";
import { useAccounts } from "../context/AccountProvider";

const DashboardPage = () => {
  const { currentAccounts, addTransaction, error, loading } = useAccounts();

  const [amount, setAmount] = useState(100);
  const [sourceId, setSourceId] = useState(currentAccounts[0]?.id || "");
  const [destinationId, setDestinationId] = useState(
    currentAccounts[1]?.id || "",
  );
  const [description, setDescription] = useState("Monthly Savings");

  const accountOptions = currentAccounts.map((acc) => ({
    id: acc.id,
    name: `${acc.name} (${acc.id} ${acc.balance.toLocaleString()})`,
  }));

  const handleTransfer = async () => {
    if (!amount || amount <= 0 || sourceId === destinationId) {
      alert("Invalid transfer parameters.");
      return;
    }
    const success = await addTransaction({
      amount: parseFloat(amount),
      sourceAccountId: sourceId,
      destinationAccountId: destinationId,
      description,
      type: "Transfer",
    });
    if (success) {
      setAmount(0);
      setDescription("");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-slate-50">
        <LuRefreshCw className="animate-spin text-indigo-600 mb-4" size={40} />
        <p className="text-slate-500 font-bold tracking-widest uppercase text-xs">
          Synchronizing Vault...
        </p>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-[1400px] mx-auto">
        {/* Header Section */}
        <div className="mb-10">
          <BalanceSection />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* LEFT COLUMN: The "Ledger" Side (8/12) */}
          <div className="lg:col-span-8 space-y-8">
            <PromoBanner />

            <div className="bg-white rounded-[2rem] border border-slate-100 p-2 shadow-sm">
              <div className="p-6">
                <h3 className="text-lg font-black text-slate-900 tracking-tight">
                  Active Accounts
                </h3>
              </div>
              <AccountList />
            </div>

            {/* Placeholder for Transactions */}
            <div className="bg-white rounded-[2rem] border border-slate-100 p-10 text-center">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                <IoReceiptOutline size={32} />
              </div>
              <h4 className="text-slate-900 font-bold">No Recent Activity</h4>
              <p className="text-slate-400 text-sm mt-1">
                Your transaction history will appear here.
              </p>
            </div>
          </div>

          {/* RIGHT COLUMN: The "Tools" Side (4/12) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Quick Transfer Widget */}
            <div className="bg-white rounded-[2rem] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
              <div className="p-6 bg-slate-900 text-white">
                <h2 className="text-lg font-bold flex items-center gap-3">
                  <LuSend className="text-indigo-400" />
                  Quick Transfer
                </h2>
                <p className="text-slate-400 text-xs mt-1 font-medium">
                  Move funds between your accounts instantly.
                </p>
              </div>

              <div className="p-6 space-y-5">
                {error && (
                  <div className="p-3 bg-rose-50 border border-rose-100 text-rose-600 text-xs font-bold rounded-xl">
                    {error}
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">
                      Amount
                    </label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">
                      Source
                    </label>
                    <select
                      value={sourceId}
                      onChange={(e) => setSourceId(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none cursor-pointer"
                    >
                      {accountOptions.map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-black uppercase text-slate-400 ml-1">
                      Destination
                    </label>
                    <select
                      value={destinationId}
                      onChange={(e) => setDestinationId(e.target.value)}
                      className="w-full p-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-50 outline-none cursor-pointer"
                    >
                      {accountOptions.map((acc) => (
                        <option key={acc.id} value={acc.id}>
                          {acc.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    onClick={handleTransfer}
                    className="w-full bg-indigo-600 text-white p-4 rounded-2xl font-black text-sm shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
                  >
                    Execute Transfer
                  </button>
                </div>
              </div>
            </div>

            {/* Recommendations Grid */}
            <div className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">
                Essentials
              </h3>
              <div className="grid grid-cols-1 gap-3">
                <RecommendedCard
                  title="Bills & Airtime"
                  placeholderImage={
                    <FaRegMoneyBillAlt className="text-emerald-500" />
                  }
                />
                <RecommendedCard
                  title="Gift Cards"
                  placeholderImage={<FiGift className="text-rose-500" />}
                />
                <RecommendedCard
                  title="Invoices"
                  placeholderImage={
                    <IoReceiptOutline className="text-indigo-500" />
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
