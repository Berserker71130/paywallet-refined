import {
  Phone,
  Wifi,
  CreditCard,
  Gift,
  Send,
  FileText,
  LayoutGrid, // Removed 'Lu'
  ArrowUpRight, // Changed from LuMoveUpRight
} from "lucide-react";

const PaymentCard = ({ title, description, icon: Icon, color, isLarge }) => (
  <div
    className={`group relative p-6 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 cursor-pointer overflow-hidden ${isLarge ? "min-h-[180px] flex flex-col justify-between" : ""}`}
  >
    {/* Hover Accent Glow */}
    <div
      className={`absolute -right-4 -top-4 w-24 h-24 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${color.replace("text", "bg")}`}
    ></div>

    <div>
      <div
        className={`p-3 rounded-2xl mb-4 inline-flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3 ${color.replace("text", "bg")}/10 ${color}`}
      >
        <Icon size={isLarge ? 28 : 22} />
      </div>

      <h3
        className={`font-black text-slate-900 tracking-tight mb-2 ${isLarge ? "text-2xl" : "text-lg"}`}
      >
        {title}
      </h3>
      <p className="text-xs font-medium text-slate-400 leading-relaxed max-w-[200px]">
        {description}
      </p>
    </div>

    {/* Subtle Arrow Indicator for Large Cards */}
    {isLarge && (
      <div className="flex justify-end">
        <div className="p-2 rounded-full bg-slate-50 text-slate-300 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
          <ArrowUpRight size={18} /> {/* Updated */}
        </div>
      </div>
    )}
  </div>
);

const PaymentsPage = () => {
  const quickActions = [
    {
      title: "Buy Airtime",
      description: "Stay connected with family and friends instantly.",
      icon: Phone,
      color: "text-blue-500",
    },
    {
      title: "Buy Data",
      description: "Uninterrupted internet access with easy top-ups.",
      icon: Wifi,
      color: "text-emerald-500",
    },
    {
      title: "Pay Bills",
      description: "Cable, internet, and utilities all in one place.",
      icon: CreditCard,
      color: "text-indigo-500",
    },
    {
      title: "Gift Cards",
      description: "Treat yourself or your loved ones instantly.",
      icon: Gift,
      color: "text-amber-500",
    },
  ];

  const sendAndReceive = [
    {
      title: "Send Money",
      description:
        "Instantly send money to contacts or bank accounts globally.",
      icon: Send,
      color: "text-indigo-600",
    },
    {
      title: "Invoices",
      description: "Professional multi-currency billing for your clients.",
      icon: FileText,
      color: "text-rose-500",
    },
  ];

  return (
    <div className="p-6 md:p-10 bg-[#F8FAFC] min-h-screen">
      <div className="max-w-[1200px] mx-auto space-y-12">
        {/* Header Section */}
        <div className="flex items-center gap-4">
          <div className="p-3 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100">
            <LayoutGrid size={24} /> {/* Updated */}
          </div>
          <div>
            <h2 className="text-3xl font-black text-slate-900 tracking-tight">
              Payment Menu
            </h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em] mt-1">
              Financial Services Dashboard
            </p>
          </div>
        </div>

        {/* Section 1: Send & Receive (Primary Actions) */}
        <section>
          <div className="flex items-center gap-3 mb-6 ml-1">
            <div className="w-1 h-4 bg-indigo-600 rounded-full"></div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
              Main Services
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sendAndReceive.map((option, index) => (
              <PaymentCard key={index} {...option} isLarge />
            ))}
          </div>
        </section>

        {/* Section 2: Utilities (Secondary Actions) */}
        <section>
          <div className="flex items-center gap-3 mb-6 ml-1">
            <div className="w-1 h-4 bg-slate-300 rounded-full"></div>
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest">
              Quick Utilities
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((option, index) => (
              <PaymentCard key={index} {...option} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PaymentsPage;
