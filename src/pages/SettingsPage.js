import { useAccounts } from "../context/AccountProvider";
import {
  LuSettings,
  LuCirclePlus, // Fixed: renamed from LuPlusCircle
  LuWallet,
  LuLogOut,
  LuRefreshCw,
  LuCircleAlert, // Fixed: renamed from LuAlertCircle
} from "react-icons/lu";
import { AccountCard, LogOutItem } from "../components/AccountCards";
import { useState } from "react";

const SettingsPage = () => {
  const {
    currentAccounts,
    availableAccounts,
    addAccount,
    deleteAccount,
    loading,
    error,
  } = useAccounts();

  const [selectedCurrencyId, setSelectedCurrencyId] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    window.location.href = "/login";
  };

  const handleAddNewAccount = () => {
    if (selectedCurrencyId) {
      addAccount(selectedCurrencyId);
      setSelectedCurrencyId("");
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <LuRefreshCw className="animate-spin text-indigo-600 mb-4" size={40} />
        <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
          Accessing Secure Vault...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-10 flex justify-center">
        <div className="max-w-md w-full bg-rose-50 border border-rose-100 p-6 rounded-[2rem] flex items-start gap-4">
          <LuCircleAlert className="text-rose-500 shrink-0" size={24} />{" "}
          {/* Fixed */}
          <div>
            <h4 className="text-rose-900 font-bold">System Sync Error</h4>
            <p className="text-rose-600 text-sm mt-1">{error}</p>
            <p className="text-rose-400 text-[10px] font-bold uppercase mt-3 tracking-widest">
              Check JSON Server Port
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-[1200px] mx-auto space-y-12">
        {/* Page Header */}
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white rounded-2xl shadow-sm border border-slate-100 text-indigo-600">
            <LuSettings size={28} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Account Settings
            </h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
              Manage your multi-currency assets
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* LEFT: Current Accounts (8/12) */}
          <section className="lg:col-span-8 space-y-6">
            <div className="flex items-center gap-3 ml-1">
              <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
                Active Wallets
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
              {currentAccounts.map((account) => (
                <AccountCard
                  key={account.id}
                  currency={`${account.currency} (${account.id})`}
                  balance={`${account.symbol}${account.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}`}
                  status={account.isDefault ? "Default" : "Active"}
                  onClick={() => console.log(`Managing ${account.currency}`)}
                  onDelete={() => deleteAccount(account.id)}
                />
              ))}
            </div>
          </section>

          {/* RIGHT: Management Tools (4/12) */}
          <div className="lg:col-span-4 space-y-8">
            {/* Add Account Card */}
            <section className="space-y-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">
                Expansion
              </h3>
              <div className="bg-slate-900 p-8 rounded-[2rem] text-white shadow-xl shadow-slate-200">
                <div className="flex items-center gap-3 mb-6">
                  <LuCirclePlus className="text-indigo-400" size={24} />{" "}
                  {/* Fixed */}
                  <h4 className="font-bold tracking-tight">New Wallet</h4>
                </div>

                <div className="space-y-6">
                  {availableAccounts && availableAccounts.length > 0 ? (
                    <>
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">
                          Currency
                        </label>
                        <select
                          value={selectedCurrencyId}
                          onChange={(e) =>
                            setSelectedCurrencyId(e.target.value)
                          }
                          className="w-full p-4 bg-slate-800 border border-slate-700 rounded-2xl text-sm font-bold text-white focus:ring-4 focus:ring-indigo-500/20 outline-none transition-all cursor-pointer appearance-none"
                        >
                          <option value="" disabled>
                            Select Currency
                          </option>
                          {availableAccounts.map((account) => (
                            <option key={account.id} value={account.id}>
                              {account.currency}
                            </option>
                          ))}
                        </select>
                      </div>

                      <button
                        onClick={handleAddNewAccount}
                        disabled={!selectedCurrencyId}
                        className={`w-full p-4 rounded-2xl font-black text-sm tracking-tight transition-all duration-300 ${
                          selectedCurrencyId
                            ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-900/20"
                            : "bg-slate-800 text-slate-600 cursor-not-allowed"
                        }`}
                      >
                        Activate Wallet
                      </button>
                    </>
                  ) : (
                    <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-800">
                      <p className="text-xs font-bold text-slate-400 leading-relaxed">
                        All available global currencies are currently active in
                        your account.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Logout Section */}
            <section className="space-y-4 pt-4">
              <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest ml-1">
                Security
              </h3>
              <button
                onClick={handleLogout}
                className="w-full group relative flex items-center justify-between p-6 bg-white border border-slate-100 rounded-[2rem] hover:bg-rose-50 hover:border-rose-100 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-slate-50 rounded-xl text-slate-400 group-hover:bg-rose-100 group-hover:text-rose-500 transition-colors">
                    <LuLogOut size={20} />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-black text-slate-900 group-hover:text-rose-700 transition-colors">
                      Logout Session
                    </p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      End current login
                    </p>
                  </div>
                </div>
              </button>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
