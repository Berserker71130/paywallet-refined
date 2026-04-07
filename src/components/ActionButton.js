import React from "react";

const ActionButton = ({ icon, label, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group flex flex-col items-center gap-3 cursor-pointer transition-all duration-300"
    >
      {/* 1. The Outer Circle: 
         - 'group-hover:-translate-y-1' gives that premium floating feel.
         - 'shadow-sm' for subtle depth.
      */}
      <div className="flex items-center justify-center w-16 h-16 bg-white rounded-2xl border border-slate-100 shadow-sm group-hover:shadow-md group-hover:border-indigo-100 group-hover:bg-indigo-50/30 transition-all duration-300">
        {/* 2. The Icon: We use the group-hover to change icon color slightly */}
        <div className="text-slate-600 group-hover:text-indigo-600 transition-colors duration-300 scale-110">
          {icon}
        </div>
      </div>

      {/* 3. The Label: Increased to text-sm for better desktop legibility */}
      <span className="text-[13px] text-slate-500 font-semibold tracking-tight group-hover:text-slate-900 transition-colors">
        {label}
      </span>
    </div>
  );
};

export default ActionButton;
