import { useState, useMemo } from "react";
import { useAccounts } from "../context/AccountProvider";
import { useExchangeRates } from "../context/ExchangeRateProvider";
import { FaChevronDown, FaCheck } from "react-icons/fa"; // Added Check icon

const AccountSelector = () => {
  const { currentAccounts, selectedAccountId, setSelectedAccountId } =
    useAccounts();
  const { exchangeRates } = useExchangeRates();

  const [isOpen, setIsOpen] = useState(false);

  const selectedAccount = useMemo(() => {
    return currentAccounts.find((acc) => acc.id === selectedAccountId);
  }, [currentAccounts, selectedAccountId]);

  const getFlag = (id) => {
    const flags = {
      NGN: "🇳🇬",
      EUR: "🇪🇺",
      USD: "🇺🇸",
      GBP: "🇬🇧",
    };
    return flags[id] || "🌍";
  };

  const handleSelect = (account) => {
    setSelectedAccountId(account.id);
    setIsOpen(false);
  };

  const convertBalance = (ngnBalance, currency) => {
    if (!exchangeRates || !exchangeRates[currency])
      return ngnBalance.toLocaleString(undefined, { minimumFractionDigits: 2 });
    return (ngnBalance * exchangeRates[currency]).toLocaleString(undefined, {
      minimumFractionDigits: 2,
    });
  };

  if (!selectedAccount) return null;

  return (
    <div className="relative inline-block text-left">
      {/* Trigger Button: Styled as a premium interactive chip */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-3 px-4 py-2 rounded-xl border transition-all duration-200
          ${
            isOpen
              ? "bg-white border-indigo-500 shadow-md ring-2 ring-indigo-50"
              : "bg-slate-50 border-slate-200 hover:border-slate-300 hover:bg-white"
          }
        `}
      >
        <span className="text-xl leading-none">
          {getFlag(selectedAccount.id)}
        </span>
        <span className="text-sm font-bold text-slate-700 tracking-tight">
          {selectedAccount.currency}
        </span>
        <FaChevronDown
          className={`text-[10px] text-slate-400 transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown Menu: Modern floating panel */}
      {isOpen && (
        <>
          {/* Transparent Overlay to close dropdown when clicking outside */}
          <div
            className="fixed inset-0 z-20"
            onClick={() => setIsOpen(false)}
          ></div>

          <div className="absolute right-0 mt-2 w-72 origin-top-right bg-white border border-slate-200 rounded-2xl shadow-2xl z-30 overflow-hidden animate-in fade-in zoom-in duration-150">
            <div className="px-4 py-3 bg-slate-50/50 border-b border-slate-100">
              <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                Select Account
              </p>
            </div>

            <div className="max-h-64 overflow-y-auto scrollbar-hide">
              {currentAccounts.map((account) => {
                const isActive = selectedAccount.id === account.id;
                return (
                  <div
                    key={account.id}
                    className={`
                      group flex items-center justify-between p-4 cursor-pointer transition-colors
                      ${isActive ? "bg-indigo-50/50" : "hover:bg-slate-50"}
                    `}
                    onClick={() => handleSelect(account)}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl leading-none">
                        {getFlag(account.id)}
                      </span>
                      <div>
                        <p
                          className={`text-sm font-bold ${isActive ? "text-indigo-600" : "text-slate-700"}`}
                        >
                          {account.currency}
                        </p>
                        <p className="text-[11px] text-slate-400 font-medium tracking-tight">
                          Balance: {account.symbol}
                          {convertBalance(account.balance, account.currency)}
                        </p>
                      </div>
                    </div>

                    {isActive && (
                      <div className="h-6 w-6 rounded-full bg-indigo-600 flex items-center justify-center shadow-sm">
                        <FaCheck className="text-white text-[10px]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AccountSelector;
