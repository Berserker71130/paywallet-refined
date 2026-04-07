import React from "react";
import { FaChevronRight } from "react-icons/fa6";

const RecommendedCard = ({ title, placeholderImage }) => {
  return (
    /* 1. Card Container: 
       - Fixed min-width ensures it doesn't squish on larger screens.
       - bg-white/80 with backdrop-blur gives a premium 'glass' look if used over a gradient.
    */
    <div className="group flex flex-col justify-between p-5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer min-h-[120px]">
      <div className="flex justify-between items-start gap-3">
        {/* Title area: Tighter leading for a professional feel */}
        <div className="flex flex-col">
          <span className="text-[13px] font-bold text-slate-800 leading-snug group-hover:text-indigo-600 transition-colors">
            {title}
          </span>
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
            Recommendation
          </span>
        </div>

        {/* Chevron: Moves slightly on hover */}
        <div className="p-1.5 rounded-lg bg-slate-50 text-slate-300 group-hover:text-indigo-500 group-hover:bg-indigo-50 transition-all duration-300">
          <FaChevronRight
            size={12}
            className="group-hover:translate-x-0.5 transition-transform"
          />
        </div>
      </div>

      {/* 2. Visual Area: 
         - Using the placeholder as a stylized brand element.
         - The opacity change on hover makes it feel interactive.
      */}
      <div className="mt-4 flex items-end justify-between">
        <div className="h-10 w-10 rounded-xl bg-slate-50 flex items-center justify-center group-hover:bg-indigo-50/50 transition-colors">
          <span className="text-2xl grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500">
            {placeholderImage}
          </span>
        </div>

        {/* Subtle Decorative Element */}
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-slate-100 group-hover:bg-indigo-200"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-100 group-hover:bg-indigo-300"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-slate-100 group-hover:bg-indigo-400"></div>
        </div>
      </div>
    </div>
  );
};

export default RecommendedCard;
