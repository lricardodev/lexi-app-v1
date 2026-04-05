"use client";
import { useSimulationStore } from "@/store/useSimulationStore";
import { Card, CardContent } from "@/components/ui/card";

export function HealthIndicator() {
  const { healthScore, antExpensesStatus } = useSimulationStore();
  
  const radius = 70;
  const stroke = 14;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (healthScore / 100) * circumference;

  const statusText = healthScore > 80 ? 'Óptima' : healthScore > 50 ? 'Regular' : 'Peligro';
  const statusColorUrl = healthScore > 80 ? '#22c55e' : healthScore > 50 ? '#f59e0b' : '#ef4444';

  return (
    <Card className="mb-6 border-border shadow-md overflow-hidden relative">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
      
      <CardContent className="p-6 flex flex-col items-center pt-6">
        <h3 className="text-muted-foreground font-semibold text-sm mb-6 uppercase tracking-wider">Salud Financiera</h3>
        
        <div className="relative flex items-center justify-center">
          <svg height={radius * 2} width={radius * 2} className="transform -rotate-90 drop-shadow-xl">
            <circle
              stroke="var(--secondary)"
              fill="transparent"
              strokeWidth={stroke}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            <circle
              stroke={statusColorUrl}
              fill="transparent"
              strokeWidth={stroke}
              strokeDasharray={circumference + ' ' + circumference}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-5xl font-black text-foreground tracking-tighter">
              {healthScore}
              <span className="text-2xl text-muted-foreground">%</span>
            </span>
            <span className="text-[10px] text-primary uppercase tracking-widest font-bold mt-1 bg-primary/10 px-2 py-0.5 rounded-full border border-primary/20">
              {statusText}
            </span>
          </div>
        </div>
        
        <p className="text-sm text-foreground/80 text-center mt-6 max-w-[220px] font-medium leading-relaxed">
          Vas por buen camino. Estado de gastos hormiga:{' '}
          <span className="text-primary font-semibold">{antExpensesStatus}</span>.
        </p>
      </CardContent>
    </Card>
  );
}
