import { LuBell, LuChevronDown, LuGlobe, LuSearch } from "react-icons/lu"; // Consistent Lucide-style icons
import { useLocation } from "react-router-dom";

const Topbar = ({ title }) => {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  const greetingName = "Manasseh";

  return (
    /* 1. Container: Sticky, glassmorphism-ready, and full-width */
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200/60 flex-shrink-0 sticky top-0 z-30">
      <div className="h-full w-full px-6 md:px-10 flex items-center justify-between">
        {/* Left side: Contextual Title or Greeting */}
        <div className="flex items-center gap-4">
          {isHomePage ? (
            <div className="flex flex-col">
              <h2 className="text-2xl font-black text-slate-900 tracking-tight">
                Welcome back, {greetingName}
                <span className="text-indigo-600 ml-1">👋</span>
              </h2>
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">
                Multi-Currency Wallet Control
              </p>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 bg-indigo-600 rounded-full hidden md:block"></div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight capitalize">
                {title}
              </h1>
            </div>
          )}
        </div>

        {/* Middle: Optional Search Bar (Fills wide screens nicely) */}
        <div className="hidden lg:flex items-center flex-1 max-w-md mx-12">
          <div className="relative w-full group">
            <LuSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500 transition-colors"
              size={18}
            />
            <input
              type="text"
              placeholder="Search transactions or assets..."
              className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-medium focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-200 outline-none transition-all"
            />
          </div>
        </div>

        {/* Right side: Global Utilities */}
        <div className="flex items-center gap-3 md:gap-6">
          {/* Rate Link: Styled as a ghost button */}
          <button className="hidden sm:flex items-center px-4 py-2 text-sm font-bold text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
            Live Rates
          </button>

          <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>

          {/* Language & Region: Combined into a sleek chip */}
          <div className="hidden md:flex items-center gap-3 px-3 py-2 bg-slate-50 border border-slate-100 rounded-xl hover:bg-white hover:border-slate-200 transition-all cursor-pointer group">
            <LuGlobe
              size={18}
              className="text-slate-400 group-hover:text-indigo-600"
            />
            <span className="text-xs font-bold text-slate-700">EN-US</span>
            <span className="px-1.5 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-black text-slate-400 uppercase">
              NG
            </span>
            <LuChevronDown size={14} className="text-slate-300" />
          </div>

          {/* Notification Center */}
          <div className="relative group cursor-pointer">
            <div className="w-11 h-11 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-indigo-600 hover:text-white hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300">
              <LuBell size={20} />
            </div>
            {/* Active Alert Dot */}
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-rose-500 border-2 border-white rounded-full shadow-sm"></span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Topbar;
