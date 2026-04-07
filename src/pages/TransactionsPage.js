import {
  LuHistory,
  LuFilter,
  LuCalendar,
  LuChevronDown,
  LuRefreshCw,
  LuDownload,
} from "react-icons/lu";
import { useAccounts } from "../context/AccountProvider";
import TransactionRow from "../components/TransactionRow";

const TransactionPage = () => {
  const { transactions, loading, error } = useAccounts();

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <LuRefreshCw className="animate-spin text-indigo-600 mb-4" size={40} />
        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
          Loading Ledger...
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
    <div className="p-6 md:p-10 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* 1. Header & Global Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-900">
              <LuHistory size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">
                Transaction History
              </h2>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
                Detailed activity log
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-all shadow-sm group">
            <LuDownload
              size={18}
              className="text-slate-400 group-hover:text-indigo-600"
            />
            Download CSV
          </button>
        </div>

        {/* 2. Filter & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-2 bg-white border border-slate-100 rounded-[2rem] shadow-sm">
          <div className="flex items-center gap-2">
            {/* Filter Chip */}
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer hover:border-indigo-200 transition-all group">
              <LuFilter
                size={14}
                className="text-slate-400 group-hover:text-indigo-600"
              />
              <span className="text-[11px] font-black uppercase text-slate-600">
                All Transactions
              </span>
              <LuChevronDown size={14} className="text-slate-300" />
            </div>

            {/* Currency Chip */}
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl cursor-pointer hover:border-indigo-200 transition-all group">
              <span className="text-[11px] font-black uppercase text-slate-600">
                All Currencies
              </span>
              <LuChevronDown size={14} className="text-slate-300" />
            </div>
          </div>

          {/* Date Range Chip */}
          <div className="flex items-center gap-3 px-5 py-2 bg-indigo-50/50 border border-indigo-100 rounded-xl cursor-pointer hover:bg-indigo-50 transition-all group mr-1">
            <LuCalendar size={14} className="text-indigo-500" />
            <span className="text-[11px] font-black uppercase text-indigo-600 tracking-wider">
              Jan 01, 2026 — Apr 07, 2026
            </span>
          </div>
        </div>

        {/* 3. The Main Table */}
        <div className="bg-white rounded-[2rem] border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
          {/* Table Header: Grid layout to match the Row component */}
          <div className="hidden lg:grid grid-cols-12 px-8 py-5 bg-slate-50/50 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-[0.15em]">
            <div className="col-span-2">Date & Time</div>
            <div className="col-span-2">Amount</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-4">Narrative</div>
            <div className="col-span-2 text-right pr-8">Status</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-slate-50">
            {transactions.length > 0 ? (
              // Reverse transactions to show newest first
              [...transactions].reverse().map((tx, index) => (
                <TransactionRow
                  key={tx.id || index}
                  date={tx.date}
                  time={tx.time}
                  amount={tx.amount}
                  symbol={tx.symbol || tx.currency} // Handles either data format
                  type={tx.type}
                  description={tx.description}
                  status={tx.status}
                />
              ))
            ) : (
              <div className="py-32 flex flex-col items-center justify-center">
                <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 mb-4">
                  <LuHistory size={40} />
                </div>
                <h3 className="text-slate-900 font-bold">No Records Found</h3>
                <p className="text-slate-400 text-sm mt-1">
                  Try adjusting your filters or date range.
                </p>
              </div>
            )}
          </div>

          {/* Footer Stats (Mini-Backend logic display) */}
          <div className="px-8 py-4 bg-slate-50/30 border-t border-slate-100 flex justify-between items-center">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Showing {transactions.length} total entries
            </p>
            <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.3em]">
              PayWallet Ledger v2.0
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionPage;
