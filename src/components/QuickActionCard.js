import React from "react";

const QuickActionCard = ({ title, description, icon }) => {
  return (
    /* 1. Main Wrapper:
       - 'group' allows us to animate internal elements together.
       - 'p-6' provides more generous padding for a Web-first look.
       - 'aspect-square' or fixed height ensures consistency in a grid.
    */
    <div className="group flex flex-col items-start p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 hover:border-indigo-200 hover:-translate-y-1.5 transition-all duration-300 cursor-pointer">
      {/* 2. Icon Area: 
         - Boxed in a soft background for a 'premium utility' feel.
         - Icon scales up slightly on hover.
      */}
      <div className="mb-5 flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-xl text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
        <div className="text-2xl group-hover:scale-110 transition-transform">
          {icon}
        </div>
      </div>

      {/* 3. Text Content: 
         - Using Slate for better contrast and a modern tech look.
      */}
      <div className="space-y-1.5">
        <h2 className="text-base font-bold text-slate-800 tracking-tight group-hover:text-indigo-600 transition-colors">
          {title}
        </h2>
        <p className="text-xs text-slate-500 font-medium leading-relaxed">
          {description}
        </p>
      </div>

      {/* 4. Subtle 'Go' Indicator (Optional but Pro): 
         - Only visible or animated on hover to show interactivity.
      */}
      <div className="mt-4 w-6 h-1 bg-slate-100 rounded-full group-hover:w-10 group-hover:bg-indigo-400 transition-all duration-500"></div>
    </div>
  );
};

export default QuickActionCard;
