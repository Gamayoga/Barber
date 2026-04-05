import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { BarberGrid } from "./components/BarberGrid";
import { BookingModal } from "./components/BookingModal";
import type { Barber } from "./types";

const fetchBarbers = async (): Promise<Barber[]> => {
  const url = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1/barbers";
  const res = await fetch(url);
  if (!res.ok) throw new Error("Gagal mengambil data");
  return res.json();
};

export default function App() {
  const { data: barbers, isLoading } = useQuery({
    queryKey: ["barbers"],
    queryFn: fetchBarbers,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#030303] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-gold/10 rounded-full blur-[80px] pointer-events-none -z-10"></div>
        <Loader2 className="animate-spin text-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.8)]" size={48} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#030303] text-[#f7f7f7] font-sans font-light selection:bg-gold selection:text-black relative">
      <Navbar />
      <Hero />
      <BarberGrid barbers={barbers} />
      <BookingModal />
    </div>
  );
}
