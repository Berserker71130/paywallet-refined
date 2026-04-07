import ActionButton from "./ActionButton";
import { FaExchangeAlt } from "react-icons/fa";
import { BsBank2 } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import { GiMoneyStack } from "react-icons/gi";
import { SiConvertio } from "react-icons/si";
import { RiSendPlaneFill } from "react-icons/ri";
import AccountSelector from "./AccountSelector";
import { useAccounts } from "../context/AccountProvider";
import { useExchangeRates } from "../context/ExchangeRateProvider";

const BalanceSection = () => {
  const { currentAccounts, selectedAccountId } = useAccounts();
  const { exchangeRates } = useExchangeRates();

  const currentAccount = currentAccounts.find(
    (acc) => acc.id === selectedAccountId,
  );

  if (!currentAccount) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-slate-400">
        <div className="w-6 h-6 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mb-3"></div>
        <p className="text-sm font-medium">Securing connection...</p>
      </div>
    );
  }

  const cardSuffix =
    currentAccount.id === "NGN"
      ? "8221"
      : currentAccount.id === "EUR"
        ? "3076"
        : "****";

  const convertedBalance = (balance, currency) => {
    if (!exchangeRates || !exchangeRates[currency])
      return balance.toLocaleString(undefined, { minimumFractionDigits: 2 });
    return (balance * exchangeRates[currency]).toLocaleString(undefined, {
      minimumFractionDigits: 2,
    });
  };

  return (
    /* 1. Main Wrapper: Using a subtle gradient and rounded borders for a 'section' feel */
    <div className="w-full bg-white rounded-3xl border border-slate-200/60 p-8 md:p-12 shadow-[0_1px_3px_rgba(0,0,0,0.02)] mb-8">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        {/* Left Side: Balance & Account Info */}
        <div className="flex-1 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <AccountSelector />
              <div className="h-px flex-1 bg-slate-100 hidden md:block"></div>
            </div>

            <div className="flex flex-col">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.15em]">
                Total Available Balance
              </p>
              <div className="flex items-baseline gap-3 mt-1">
                <h1 className="text-5xl md:text-6xl font-black text-slate-900 tracking-tight">
                  <span className="text-3xl md:text-4xl text-slate-400 mr-1">
                    ₦
                  </span>
                  {currentAccount.balance.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </h1>

                {/* Secondary Currency Toggle */}
                <div className="group flex items-center gap-2 px-3 py-1.5 bg-indigo-50 rounded-full cursor-pointer hover:bg-indigo-100 transition-colors">
                  <span className="text-sm font-bold text-indigo-600">
                    {currentAccount.symbol}
                    {convertedBalance(
                      currentAccount.balance,
                      currentAccount.id,
                    )}
                  </span>
                  <FaExchangeAlt className="text-[10px] text-indigo-400 group-hover:rotate-180 transition-transform duration-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Bank/Card Pill */}
          <div className="inline-flex items-center bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 transition-all hover:bg-white hover:shadow-sm group cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white mr-3 shadow-indigo-100 shadow-lg">
              <BsBank2 size={16} />
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold text-slate-700 tracking-wide">
                •••• {cardSuffix}
              </span>
              <FaArrowRight
                size={12}
                className="text-slate-300 group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>

        {/* Right Side: Quick Actions (Wider for Web) */}
        <div className="flex items-center gap-4 md:gap-8 bg-slate-50/50 p-6 md:p-8 rounded-2xl border border-slate-100">
          <ActionButton icon={<GiMoneyStack size={24} />} label="Add Money" />
          <div className="w-px h-12 bg-slate-200 hidden md:block"></div>
          <ActionButton icon={<RiSendPlaneFill size={24} />} label="Send" />
          <div className="w-px h-12 bg-slate-200 hidden md:block"></div>
          <ActionButton icon={<SiConvertio size={24} />} label="Convert" />
        </div>
      </div>
    </div>
  );
};

export default BalanceSection;
