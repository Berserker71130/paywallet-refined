import { IoIosArrowForward } from "react-icons/io";

const TransactionRow = ({ date, time, amount, type, description, status }) => {
  const isDeposit = type === "Deposit";

  // Dynamic Styles
  const amountColor = isDeposit ? "text-emerald-600" : "text-slate-900";
  const amountSign = isDeposit ? "+" : "-";
  const displayType = type === "Transfer" ? "Sent" : type;

  return (
    /* 1. The Container: 
       - Switched to CSS Grid (12 columns) for pixel-perfect laptop alignment.
       - Added a subtle 'border-l' on hover to indicate selection.
    */
    <div className="group grid grid-cols-12 items-center py-5 px-4 border-b border-slate-100 last:border-0 hover:bg-slate-50/50 transition-all duration-200 cursor-pointer relative overflow-hidden">
      {/* Visual Indicator on Hover */}
      <div className="absolute left-0 w-1 h-0 bg-indigo-600 group-hover:h-full transition-all duration-300"></div>

      {/* Column 1: Date & Time (Spans 2/12) */}
      <div className="col-span-2 space-y-0.5">
        <p className="text-sm font-bold text-slate-800 tracking-tight">
          {date}
        </p>
        <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
          {time}
        </p>
      </div>

      {/* Column 2: Amount (Spans 2/12) 
          - tabular-nums ensures digits align perfectly in a list.
      */}
      <div
        className={`col-span-2 text-sm font-black tracking-tight tabular-nums ${amountColor}`}
      >
        {amountSign}
        {amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
      </div>

      {/* Column 3: Type (Spans 2/12) */}
      <div className="col-span-2">
        <span
          className={`inline-flex px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${
            isDeposit
              ? "bg-emerald-50 text-emerald-600 border-emerald-100"
              : "bg-slate-50 text-slate-500 border-slate-100"
          }`}
        >
          {displayType}
        </span>
      </div>

      {/* Column 4: Description (Spans 4/12) */}
      <div className="col-span-4 pr-4">
        <p className="text-sm font-semibold text-slate-600 truncate group-hover:text-slate-900 transition-colors">
          {description}
        </p>
      </div>

      {/* Column 5: Status (Spans 2/12) */}
      <div className="col-span-2 flex items-center justify-end gap-4">
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all ${
            status === "Completed"
              ? "bg-white border-emerald-100 text-emerald-700 shadow-sm shadow-emerald-50"
              : "bg-slate-50 border-slate-200 text-slate-500"
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              status === "Completed"
                ? "bg-emerald-500 animate-pulse"
                : "bg-slate-400"
            }`}
          ></span>
          <span className="text-[10px] font-bold uppercase tracking-tight">
            {status}
          </span>
        </div>

        <IoIosArrowForward
          className="text-slate-300 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all"
          size={18}
        />
      </div>
    </div>
  );
};

export default TransactionRow;
