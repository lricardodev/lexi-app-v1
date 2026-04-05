"use client";
import { ChevronRight, CreditCard, ScrollText, Smartphone, PiggyBank } from "lucide-react";
import { useSimulationStore } from "@/store/useSimulationStore";

export function UniversityStats() {
  const { currentBudget } = useSimulationStore();

  return (
    <div className="bg-background pt-6 pb-2">
      <div className="px-6 mb-8 cursor-pointer group flex justify-between items-center">
        <div>
          <h2 className="text-foreground font-semibold text-lg hover:underline decoration-border underline-offset-4">
            Cuenta Simulación
          </h2>
          <h1 className="text-3xl font-bold text-foreground tracking-tight mt-2">
            ${currentBudget.toLocaleString('es-MX', { minimumFractionDigits: 2 })}
          </h1>
        </div>
        <ChevronRight className="text-muted-foreground group-hover:text-foreground transition-colors" />
      </div>

      {/* Action Carousel */}
      <div className="flex overflow-x-auto gap-4 px-6 pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        
        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="bg-secondary/50 p-5 rounded-full hover:bg-secondary cursor-pointer transition flex items-center justify-center w-[72px] h-[72px]">
            <Smartphone size={24} className="text-foreground" />
          </div>
          <span className="text-xs font-semibold text-foreground">Conectar</span>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="bg-secondary/50 p-5 rounded-full hover:bg-secondary cursor-pointer transition flex items-center justify-center w-[72px] h-[72px]">
            <ScrollText size={24} className="text-foreground" />
          </div>
          <span className="text-xs font-semibold text-foreground">Misiones</span>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="bg-secondary/50 p-5 rounded-full hover:bg-secondary cursor-pointer transition flex items-center justify-center w-[72px] h-[72px]">
            <CreditCard size={24} className="text-foreground" />
          </div>
          <span className="text-xs font-semibold text-foreground">Tarjetas</span>
        </div>

        <div className="flex flex-col items-center gap-2 shrink-0">
          <div className="bg-secondary/50 p-5 rounded-full hover:bg-secondary cursor-pointer transition flex items-center justify-center w-[72px] h-[72px]">
            <PiggyBank size={24} className="text-foreground" />
          </div>
          <span className="text-xs font-semibold text-foreground">Invertir XP</span>
        </div>

      </div>
    </div>
  );
}
