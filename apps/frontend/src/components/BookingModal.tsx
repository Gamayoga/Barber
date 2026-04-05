import { CheckCircle, X, Loader2 } from "lucide-react";
import { useAtom } from "jotai";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { selectedBarberAtom } from "../store";

export function BookingModal() {
  const queryClient = useQueryClient();
  const [selectedBarber, setSelectedBarber] = useAtom(selectedBarberAtom) as [any, (barber: any) => void];
  const [customerName, setCustomerName] = useState<string>("");

  const mutation = useMutation({
    mutationFn: async (newBooking: any) => {
      const url = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1/bookings";
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newBooking),
      });
      return res.json();
    },
    onSuccess: () => {
      alert("✅ Reservasi Berhasil!");
      setSelectedBarber(null);
      setCustomerName("");
      queryClient.invalidateQueries({ queryKey: ["barbers"] });
    },
  });

  if (!selectedBarber) return null;

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-6 z-[100] transition-opacity duration-300">
      <div className="bg-[#030303] w-full max-w-4xl rounded-[2.5rem] md:rounded-[3rem] border border-white/10 overflow-hidden shadow-[0_0_80px_rgba(212,175,55,0.05)] flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-500 relative">
        {/* Glow effect inside modal */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-[80px] pointer-events-none -z-10"></div>
        
        <div className="w-full md:w-1/2 h-56 md:h-auto relative border-b md:border-b-0 md:border-r border-white/10">
           <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#030303] to-transparent z-10 pointer-events-none opacity-90 md:from-[#030303] md:via-transparent md:to-[#030303]"></div>
          <img
            src={selectedBarber.profilePic}
            className="w-full h-full object-cover grayscale opacity-80"
            alt={selectedBarber.name}
          />
        </div>

        <div className="p-8 md:p-14 flex-1 relative flex flex-col justify-center text-left z-20">
          <button
            onClick={() => setSelectedBarber(null)}
            className="absolute top-6 right-6 md:top-8 md:right-8 text-zinc-500 hover:text-gold transition-colors bg-white/5 border border-white/10 p-2.5 rounded-full hover:bg-white/10"
          >
            <X size={20} />
          </button>
          
          <h2 className="text-4xl md:text-5xl font-black tracking-tighter mb-2 uppercase text-[#f7f7f7] drop-shadow-md">
            Reservasi
          </h2>
          <p className="text-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-12">
            Expert: {selectedBarber.name}
          </p>

          <div className="space-y-10">
            <div className="relative">
              <label className="block text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500 mb-2">
                Nama Lengkap
              </label>
              <input
                type="text"
                className="w-full bg-transparent border-b-2 border-white/10 py-3 outline-none focus:border-gold transition-all font-black text-2xl text-white placeholder:text-zinc-800"
                placeholder="JOHN DOE"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </div>
            
            <button
              onClick={() => {
                if (!customerName.trim()) return alert("Nama wajib diisi!");
                mutation.mutate({
                  customerName,
                  barberId: selectedBarber.id,
                  service: "Premium Cut",
                  bookingDate: new Date().toISOString(),
                });
              }}
              disabled={mutation.isPending}
              className="w-full bg-gradient-to-r from-gold to-gold-hover text-black py-5 rounded-2xl font-black uppercase text-xs md:text-sm tracking-[0.2em] flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:hover:translate-y-0"
            >
              {mutation.isPending ? (
                 <Loader2 className="animate-spin" size={20} />
              ) : (
                <>
                  <CheckCircle size={18} /> Confirm Booking
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
