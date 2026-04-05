import { Scissors, MapPin } from "lucide-react";

export function Navbar() {
  return (
    <nav className="border-b border-white/5 px-8 py-5 sticky top-0 bg-[#030303]/80 backdrop-blur-xl z-50 transition-all">
      <div className="max-w-[1600px] mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4 cursor-pointer group">
          <div className="bg-gold text-black p-2.5 rounded-lg group-hover:scale-105 transition-transform shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            <Scissors size={20} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase">
            Barberia<span className="text-gold">.Studio</span>
          </h1>
        </div>
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-full cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all">
          <MapPin size={14} className="text-gold" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#f7f7f7]">
            Jakarta Selatan
          </span>
        </div>
      </div>
    </nav>
  );
}
