import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
// Import QueryClient sesuai materi Day 12 [cite: 94]
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Membuat instance queryClient
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Bungkus App dengan Provider agar useQuery di App.tsx tidak error [cite: 95] */}
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
