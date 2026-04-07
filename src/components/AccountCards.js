import { Plus, ChevronRight, LogOut, Trash2 } from "lucide-react";

export const AccountCard = ({
  currency,
  balance,
  status,
  onClick,
  onDelete,
}) => (
  /* Change: bg-white with a very thin border. Added shadow-sm for depth. */
  <div
    onClick={onClick}
    className="group flex items-center justify-between p-5 bg-white rounded-xl border border-slate-200 cursor-pointer hover:border-indigo-400 hover:shadow-md transition-all duration-200"
  >
    <div className="flex-1">
      <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
        {currency} Account
      </p>
      <p className="text-2xl font-bold text-slate-900">
        {balance.replace("NGN", "₦")}
      </p>
      {status && (
        <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 border border-indigo-100">
          {status}
        </div>
      )}
    </div>

    <div className="flex items-center space-x-3">
      {onDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="p-2.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
          title="Remove Account"
        >
          <Trash2 size={18} />
        </button>
      )}
      {/* Icon slides slightly right on hover for a "pro" interaction feel */}
      <ChevronRight
        size={20}
        className="text-slate-300 group-hover:translate-x-1 transition-transform"
      />
    </div>
  </div>
);

// Card component for adding new account
export const AddAccountCard = ({ currency, onClick }) => (
  <div className="flex items-center justify-between p-5 bg-slate-50/50 rounded-xl border border-dashed border-slate-300 hover:border-slate-400 transition-colors">
    <div>
      <p className="text-sm font-semibold text-slate-600">{currency}</p>
      <p className="text-xs text-slate-400">Open a new sub-account</p>
    </div>
    <button
      onClick={onClick}
      className="flex items-center space-x-2 px-4 py-2 bg-emerald-600 text-white text-sm font-semibold rounded-lg hover:bg-emerald-700 shadow-sm active:scale-95 transition-all"
    >
      <Plus size={16} strokeWidth={3} />
      <span>Add Account</span>
    </button>
  </div>
);

export const LogOutItem = ({ onclick }) => (
  /* Change: Simplified for a cleaner footer look */
  <div className="mt-4 overflow-hidden">
    <div
      className="group flex items-center justify-between p-4 rounded-xl border border-transparent hover:border-red-100 hover:bg-red-50/50 transition-all duration-200 cursor-pointer"
      onClick={onclick}
    >
      <div className="flex items-center space-x-3">
        <div className="p-2 bg-white rounded-lg border border-slate-100 group-hover:border-red-200 transition-colors">
          <LogOut
            size={18}
            className="text-slate-500 group-hover:text-red-600"
          />
        </div>
        <p className="text-sm font-semibold text-slate-600 group-hover:text-red-700">
          Log Out
        </p>
      </div>
      <ChevronRight
        size={16}
        className="text-slate-300 group-hover:text-red-400"
      />
    </div>
  </div>
);
