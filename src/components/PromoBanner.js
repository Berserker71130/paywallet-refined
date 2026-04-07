import { FaArrowRight } from "react-icons/fa6";
import { IoCloseOutline } from "react-icons/io5"; // Cleaner close icon

const PromoBanner = () => {
  return (
    <div className="relative w-full overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-600 via-indigo-800 to-slate-900 p-8 md:p-10 shadow-2xl shadow-indigo-200/50 group">
      {/* Decorative Background Glows */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-indigo-400 rounded-full blur-[100px] opacity-20 group-hover:opacity-30 transition-opacity"></div>

      {/* Refined Close Button */}
      <button className="absolute top-6 right-6 p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/70 hover:text-white transition-all z-20">
        <IoCloseOutline size={20} />
      </button>

      <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        {/* Left Side: Content */}
        <div className="w-full md:w-3/5 space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-400/20 border border-indigo-400/30 text-indigo-200 text-[10px] font-bold uppercase tracking-[0.2em]">
            New Feature
          </div>

          <h2 className="text-3xl md:text-4xl font-black leading-tight text-white tracking-tight">
            Collect stamps from every <br className="hidden md:block" />
            country you send money to.
          </h2>

          <button className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-white text-indigo-900 font-bold text-sm hover:bg-indigo-50 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200">
            View your passport
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Right Side: The "Stamps" Visual */}
        <div className="w-full md:w-2/5 relative h-48 flex items-center justify-center">
          {/* Stamp: UK */}
          <div className="absolute top-0 right-12 w-24 h-16 bg-white/10 backdrop-blur-md border border-white/20 rounded-lg shadow-2xl transform -rotate-12 hover:rotate-0 transition-transform duration-500 z-0 flex items-center justify-center group/stamp">
            <div className="text-[10px] text-white/40 font-black tracking-widest text-center">
              UNITED
              <br />
              KINGDOM
            </div>
          </div>

          {/* Stamp: GERMANY */}
          <div className="absolute top-8 right-0 w-24 h-16 bg-white shadow-2xl rounded-lg transform rotate-12 hover:rotate-0 transition-transform duration-500 z-10 flex items-center justify-center">
            <div className="text-[10px] text-slate-800 font-black tracking-widest text-center border-2 border-slate-800 p-1">
              DEUTSCHLAND
            </div>
          </div>

          {/* Stamp: MEXICO (Featured) */}
          <div className="absolute bottom-4 right-16 w-28 h-20 bg-indigo-500 shadow-2xl rounded-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500 z-20 flex flex-col items-center justify-center border-4 border-indigo-400">
            <div className="text-[8px] text-indigo-200 font-bold tracking-widest mb-1">
              MÉXICO
            </div>
            <div className="w-8 h-8 rounded-full bg-indigo-400/50 flex items-center justify-center text-white font-bold">
              🇲🇽
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PromoBanner;
