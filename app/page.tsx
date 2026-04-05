import { Header } from "@/components/Header";
import { HealthIndicator } from "@/components/HealthIndicator";
import { UniversityStats } from "@/components/UniversityStats";
import { ActionButtons } from "@/components/ActionButtons";
import { WhatsAppConnect } from "@/components/WhatsAppConnect";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f1f5f9] text-foreground font-sans selection:bg-primary/30">
      <div className="max-w-[800px] mx-auto min-h-screen bg-background relative shadow-2xl flex flex-col overflow-hidden">
        
        <main className="relative z-10 flex flex-col h-full overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-10">
          <Header />
          <UniversityStats />
          
          <div className="px-5 mt-2 flex flex-col gap-4">
            <WhatsAppConnect />
            <HealthIndicator />
            <ActionButtons />
          </div>
        </main>
      </div>
    </div>
  );
}
