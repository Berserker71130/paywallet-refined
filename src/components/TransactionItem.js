import { FiChevronRight } from "react-icons/fi";
import { LuArrowUpRight, LuArrowDownLeft } from "react-icons/lu"; // More specific icons

const TransactionItem = ({ transaction, symbol }) => {
  const { type, description, amount, date } = transaction;

  const isSent = type === "sent";
  const amountColor = isSent ? "text-slate-900" : "text-emerald-600";
  const amountSign = isSent ? "-" : "+";
  const iconColor = isSent
    ? "text-rose-500 bg-rose-50"
    : "text-emerald-500 bg-emerald-50";

  return (
    /* 1. Container: 
       - 'group' allows us to trigger the chevron and accent bar on hover.
       - border-b only (instead of full border) for a clean 'list' feel.
    */
    <div className="group relative flex items-center justify-between p-4 bg-white border-b border-slate-100 hover:bg-slate-50/80 transition-all duration-200 cursor-pointer">
      {/* Active Hover Accent Bar */}
      <div className="absolute left-0 w-1 h-0 bg-indigo-500 group-hover:h-3/5 rounded-r-full transition-all duration-300"></div>

      <div className="flex items-center gap-4">
        {/* 2. Icon: Styled as a 'Squircle' for a modern look */}
        <div
          className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl transition-transform group-hover:scale-105 ${iconColor}`}
        >
          {isSent ? (
            <LuArrowUpRight size={20} />
          ) : (
            <LuArrowDownLeft size={20} />
          )}
        </div>

        <div className="space-y-0.5">
          <p className="font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
            {description}
          </p>
          <div className="flex items-center gap-2">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              {new Date(date).toLocaleDateString(undefined, {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <span className="w-1 h-1 rounded-full bg-slate-200"></span>
            <p className="text-[11px] font-medium text-slate-400">Completed</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* 3. Amount Display: 
           - Increased font weight for scannability.
           - Used toLocaleString for proper comma separation.
        */}
        <div className="text-right">
          <p className={`font-black text-base tracking-tight ${amountColor}`}>
            {amountSign}
            {symbol}
            {Math.abs(amount).toLocaleString(undefined, {
              minimumFractionDigits: 2,
            })}
          </p>
          <p className="text-[10px] font-bold text-slate-300 uppercase">
            Successful
          </p>
        </div>

        {/* Chevron: Slides slightly right on hover */}
        <FiChevronRight className="text-slate-300 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
      </div>
    </div>
  );
};

export default TransactionItem;
