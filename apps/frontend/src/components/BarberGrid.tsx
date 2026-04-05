import { Star, ArrowRight } from "lucide-react";
import { useAtom } from "jotai";
import { selectedBarberAtom } from "../store";
import type { Barber } from "../types";

interface Props {
  barbers: Barber[] | undefined;
}

export function BarberGrid({ barbers }: Props) {
  const [, setSelectedBarber] = useAtom(selectedBarberAtom) as [any, (barber: Barber | null) => void];

  return (
    <main className="px-8 py-20 border-t border-white/5 relative">
      <div className="max-w-[1600px] mx-auto">
        <div className="flex items-center justify-between mb-16">
          <h3 className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] text-gold">
            Barber Tersedia ({barbers?.length || 0})
          </h3>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent mx-8 md:mx-12 hidden sm:block"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {barbers?.map((barber) => (
            <div
              key={barber.id}
              className="group bg-[#0a0a0a] border border-white/5 rounded-[2.5rem] overflow-hidden hover:border-gold/30 hover:shadow-[0_0_40px_rgba(212,175,55,0.06)] transition-all duration-500 flex flex-col relative"
            >
              <div className="aspect-[3/4] overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0a0a0a] z-10 pointer-events-none opacity-80"></div>
                <img
                  src={barber.profilePic}
                  className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                  alt={barber.name}
                />
                <div className="absolute top-6 right-6 bg-black/50 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl flex items-center gap-1.5 text-[10px] font-black text-gold z-20 shadow-xl">
                  <Star size={12} className="fill-gold" /> 4.9
                </div>
              </div>

              <div className="p-8 flex flex-col flex-1 text-left relative z-20 -mt-20">
                <span className="text-[10px] font-black uppercase tracking-widest text-gold mb-2 block drop-shadow-md">
                  {barber.specialty}
                </span>
                <h4 className="text-3xl font-black uppercase tracking-tighter mb-4 text-[#f7f7f7] drop-shadow-lg group-hover:text-gold transition-colors">
                  {barber.name}
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8 line-clamp-2">
                  {barber.bio}
                </p>

                <button
                  onClick={() => setSelectedBarber(barber)}
                  className="w-full mt-auto bg-white/5 border border-white/10 text-[#f7f7f7] py-5 rounded-2xl font-bold text-[10px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 group/btn"
                >
                  Booking Sesi <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
