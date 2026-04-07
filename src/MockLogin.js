import React, { useState } from "react";
import { Lock, Mail, ShieldCheck } from "lucide-react"; // Added for a premium security feel

const MOCK_USER = {
  username: "user@paywallet.com",
  password: "SecurePassword123",
};

const MockLogin = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Credentials are required to access your vault.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("That doesn't look like a valid email address.");
      return;
    }

    if (email === MOCK_USER.username && password === MOCK_USER.password) {
      setIsAuthenticated(true);
      localStorage.setItem("isAuthenticated", "true");
      window.location.href = "/dashboard";
    } else {
      setError("Invalid credentials. Please verify and try again.");
    }
  };

  return (
    /* 1. Background: Subtle mesh gradient for a modern tech feel */
    <div className="flex items-center justify-center min-h-screen bg-[#F8FAFC] bg-[radial-gradient(at_top_left,_#F1F5F9_0%,_#F8FAFC_100%)] p-6">
      <div className="w-full max-w-md">
        {/* Logo / Branding Area */}
        <div className="flex flex-col items-center mb-10">
          <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-xl shadow-indigo-200 mb-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            <ShieldCheck className="text-white" size={32} strokeWidth={2.5} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            PayWallet<span className="text-indigo-600">.</span>
          </h2>
          <p className="text-slate-500 text-sm mt-2 font-medium">
            Secure Banking for Modern Teams
          </p>
        </div>

        {/* 2. The Login Card: Clean white with high-end shadows */}
        <div className="bg-white rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100 p-8 md:p-10 transition-all">
          {error && (
            <div className="mb-6 flex items-center gap-3 text-sm font-semibold text-red-600 bg-red-50 p-4 rounded-xl border border-red-100 animate-in fade-in slide-in-from-top-1">
              <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-xs font-bold uppercase tracking-widest text-slate-400 ml-1"
              >
                Account Email
              </label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail
                    className="text-slate-300 group-focus-within:text-indigo-500 transition-colors"
                    size={18}
                  />
                </div>
                <input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label
                  htmlFor="password"
                  className="text-xs font-bold uppercase tracking-widest text-slate-400"
                >
                  Password
                </label>
                <button
                  type="button"
                  className="text-[11px] font-bold text-indigo-600 hover:text-indigo-700"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock
                    className="text-slate-300 group-focus-within:text-indigo-500 transition-colors"
                    size={18}
                  />
                </div>
                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 text-sm font-medium placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-indigo-50 focus:border-indigo-500 outline-none transition-all"
                />
              </div>
            </div>

            {/* 3. The Submit Button: Large, bold, and high-impact */}
            <button
              type="submit"
              className="w-full mt-4 py-4 px-6 bg-slate-900 text-white rounded-2xl text-sm font-bold shadow-xl shadow-slate-200 hover:bg-indigo-600 hover:shadow-indigo-200 active:scale-[0.98] transition-all duration-200"
            >
              Sign in to Dashboard
            </button>
          </form>

          {/* Secondary Action */}
          <div className="mt-8 pt-6 border-t border-slate-50 text-center">
            <p className="text-sm text-slate-500 font-medium">
              Don't have an account?{" "}
              <button className="text-indigo-600 font-bold hover:underline">
                Get Started
              </button>
            </p>
          </div>
        </div>

        {/* Legal/Footer info */}
        <p className="text-center text-[10px] text-slate-400 mt-8 font-bold uppercase tracking-[0.2em]">
          Protected by 256-bit AES Encryption
        </p>
      </div>
    </div>
  );
};

export default MockLogin;
