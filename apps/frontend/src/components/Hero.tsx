import { ShieldCheck } from "lucide-react";

export function Hero() {
  return (
    <header className="px-8 pt-24 pb-16 relative overflow-hidden">
      {/* Decorative Blur / Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[800px] h-[400px] md:h-[500px] bg-gold/5 rounded-full blur-[100px] md:blur-[150px] pointer-events-none -z-10"></div>
      
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 text-left">
          <div className="max-w-5xl relative z-10">
            <div className="inline-flex items-center gap-2 bg-gold/10 text-gold px-4 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.2em] mb-8 border border-gold/20 backdrop-blur-md shadow-[0_0_15px_rgba(212,175,55,0.1)]">
              <ShieldCheck size={14} /> Premium Verified Studio
            </div>
            <h2 className="text-6xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-[-0.04em] uppercase text-[#f7f7f7] drop-shadow-2xl">
              Tampil <br />
              <span className="text-transparent border-gold bg-clip-text bg-gradient-to-r from-gold to-gold-hover">
                Maksimal.
              </span>
            </h2>
          </div>
          <div className="max-w-sm pb-6 relative z-10">
            <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-6 font-light">
              Pilih pangkas rambut eksklusif tanpa antre. Nikmati pelayanan sekelas eksekutif dari ahlinya peraih penghargaan.
            </p>
            <div className="h-[2px] w-24 bg-gradient-to-r from-gold to-transparent"></div>
          </div>
        </div>
      </div>
    </header>
  );
}
