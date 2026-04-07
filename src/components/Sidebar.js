import { Link, useLocation } from "react-router-dom";
import {
  LuLayoutDashboard,
  LuHouse, // Updated from LuHome
  LuHistory,
  LuSettings,
  LuCreditCard,
  LuCircleUser, // Updated from LuUserCircle
} from "react-icons/lu";

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/", icon: LuHouse }, // Updated
    { name: "Dashboard", path: "/dashboard", icon: LuLayoutDashboard },
    { name: "Payments", path: "/payments", icon: LuCreditCard },
    { name: "Transactions", path: "/transactions", icon: LuHistory },
    { name: "Settings", path: "/settings", icon: LuSettings },
  ];

  return (
    <nav className="w-72 h-screen bg-white border-r border-slate-200/60 p-6 flex flex-col sticky top-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)]">
      {/* 1. Brand Logo Area */}
      <div className="flex items-center gap-3 px-2 mb-12">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100 transform -rotate-3">
          <span className="text-white font-black text-xl">P</span>
        </div>
        <span className="text-xl font-black text-slate-900 tracking-tight">
          PayWallet<span className="text-indigo-600">.</span>
        </span>
      </div>

      {/* 2. Navigation Items */}
      <div className="flex-1 space-y-2">
        <p className="px-3 mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
          Main Menu
        </p>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`group relative flex items-center px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "bg-indigo-50 text-indigo-700 shadow-sm"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {/* Active Indicator Bar */}
              {isActive && (
                <div className="absolute left-0 w-1 h-6 bg-indigo-600 rounded-r-full" />
              )}

              <Icon
                className={`mr-4 text-xl transition-transform duration-300 ${
                  isActive ? "scale-110" : "group-hover:scale-110"
                }`}
              />

              <span
                className={`text-sm font-bold tracking-tight ${
                  isActive
                    ? "opacity-100"
                    : "opacity-80 group-hover:opacity-100"
                }`}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>

      {/* 3. User Profile Footer */}
      <div className="pt-6 border-t border-slate-100">
        <div className="flex items-center gap-3 px-3 py-4 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group">
          <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
            <LuCircleUser size={24} className="text-slate-400" />{" "}
            {/* Updated */}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900 truncate">
              Manasseh
            </p>
            <p className="text-[10px] font-medium text-slate-400 truncate tracking-wide">
              Standard Account
            </p>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
