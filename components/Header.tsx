"use client";
import { User, HelpCircle, UserPlus, Sparkles } from "lucide-react";
import { useSimulationStore } from "@/store/useSimulationStore";

export function Header() {
  const { level, xp } = useSimulationStore();

  return (
    <header className="relative bg-linear-to-r from-primary to-[#0e7434] text-primary-foreground pt-12 pb-8 px-6 flex flex-col gap-6 overflow-hidden">
      
      {/* Aztec Calendar Watermark (Reloj Azteca) */}
      <div 
        className="absolute -top-16 -right-16 w-64 h-64 opacity-50 mix-blend-overlay rotate-[15deg] pointer-events-none"
        style={{ 
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='400' height='400' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23ffffff' stroke-width='0.5' opacity='0.3'%3E%3Ccircle cx='50' cy='50' r='48' /%3E%3Ccircle cx='50' cy='50' r='45' stroke-dasharray='2, 2' stroke-width='2' /%3E%3Ccircle cx='50' cy='50' r='40' /%3E%3Cpath d='M50 2 L55 10 L45 10 Z' fill='%23ffffff' /%3E%3Cpath d='M50 98 L55 90 L45 90 Z' fill='%23ffffff' /%3E%3Cpath d='M2 50 L10 45 L10 55 Z' fill='%23ffffff' /%3E%3Cpath d='M98 50 L90 45 L90 55 Z' fill='%23ffffff' /%3E%3Cpath d='M16 16 L22 24 L18 26 Z' fill='%23ffffff' /%3E%3Cpath d='M84 16 L78 24 L82 26 Z' fill='%23ffffff' /%3E%3Cpath d='M16 84 L22 76 L18 74 Z' fill='%23ffffff' /%3E%3Cpath d='M84 84 L78 76 L82 74 Z' fill='%23ffffff' /%3E%3Ccircle cx='50' cy='50' r='30' /%3E%3Ccircle cx='50' cy='50' r='28' stroke-dasharray='4, 1' stroke-width='1.5' /%3E%3Crect x='35' y='35' width='10' height='10' /%3E%3Crect x='55' y='35' width='10' height='10' /%3E%3Crect x='35' y='55' width='10' height='10' /%3E%3Crect x='55' y='55' width='10' height='10' /%3E%3Ccircle cx='50' cy='50' r='10' /%3E%3Ccircle cx='47' cy='48' r='1' fill='%23ffffff' /%3E%3Ccircle cx='53' cy='48' r='1' fill='%23ffffff' /%3E%3Cpath d='M48 53 Q50 55 52 53' stroke-width='1' /%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'center'
        }}
      ></div>

      {/* Decorative Gold Aztec Border Bottom */}
      <div className="absolute bottom-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500"></div>

      {/* Top Icons */}
      <div className="relative z-10 flex justify-between items-start">
        <div className="bg-white/10 p-3 rounded-xl border border-white/20 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition shadow-[0_4px_0_rgba(0,0,0,0.1)]">
          <User size={24} className="text-white" />
        </div>
        <div className="flex gap-4 items-center bg-black/10 px-4 py-2 rounded-2xl backdrop-blur-sm border border-white/10">
          <EyeIcon />
          <HelpCircle size={22} className="opacity-80 hover:opacity-100 cursor-pointer text-amber-200" />
          <UserPlus size={22} className="opacity-80 hover:opacity-100 cursor-pointer" />
        </div>
      </div>
      
      {/* Greeting */}
      <div className="relative z-10 mt-2">
        <h2 className="text-[26px] font-extrabold tracking-tight drop-shadow-md">
          Hola, Universitario
        </h2>
        <div className="inline-flex items-center gap-2 mt-2 bg-black/20 px-3 py-1.5 rounded-lg border border-amber-400/30">
          <Sparkles size={16} className="text-amber-400" />
          <p className="text-amber-100 font-medium text-sm tracking-wide">
            Guerrero Águila (Nivel {level}) • <span className="text-white font-bold">{xp} XP</span>
          </p>
        </div>
      </div>
    </header>
  );
}

function EyeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="opacity-80 hover:opacity-100 cursor-pointer">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  );
}
