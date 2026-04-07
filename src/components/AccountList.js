import React from "react";
import { useAccounts } from "../context/AccountProvider";
import { Wallet, AlertCircle } from "lucide-react"; // Added icons for a pro touch

const AccountList = () => {
  const { currentAccounts, loading, error } = useAccounts();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 space-y-4">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-400 font-medium animate-pulse">
          Syncing accounts...
        </p>
      </div>
    );
  }

  return (
    <div className="py-2">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-slate-800 tracking-tight flex items-center gap-2">
          <Wallet size={20} className="text-indigo-600" />
          My Assets
        </h3>
        <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors">
          View All
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl mb-6">
          <AlertCircle size={18} />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {currentAccounts.length > 0 ? (
        /* Improved Horizontal Scroll with better spacing for wide screens */
        <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-hide px-1">
          {currentAccounts.map((account) => (
            <div
              key={account.id}
              className="flex-shrink-0 w-80 p-6 bg-white rounded-2xl border border-slate-200 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07)] hover:shadow-lg hover:border-indigo-200 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-widest">
                  {account.name}
                </span>
                <div className="h-2 w-8 bg-slate-200 rounded-full group-hover:bg-indigo-200 transition-colors"></div>
              </div>

              <div className="space-y-1">
                <p className="text-slate-400 text-xs font-medium uppercase tracking-wider">
                  Available Balance
                </p>
                <h3 className="text-3xl font-bold text-slate-900 flex items-baseline gap-1">
                  <span className="text-lg font-semibold text-slate-400">
                    {account.currency}
                  </span>
                  {account.balance.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </h3>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-50 flex items-center justify-between">
                <p className="text-[10px] font-mono text-slate-400 uppercase">
                  ID: {account.id.toString().slice(0, 8)}...
                </p>
                <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="p-10 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center bg-slate-50/50">
          <p className="text-slate-500 font-medium italic">
            No accounts found in the database.
          </p>
          <button className="mt-2 text-sm text-indigo-600 font-semibold">
            + Open your first account
          </button>
        </div>
      )}
    </div>
  );
};

export default AccountList;
