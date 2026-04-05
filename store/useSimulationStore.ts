import { create } from 'zustand';

export interface Mission {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  options: { label: string; impact: number; textResponse: string }[];
}

export interface SimulationState {
  healthScore: number; // 0-100
  xp: number; // Total XP
  level: number;
  currentBudget: number;
  spendingLimit: number;
  debtRatio: number;
  antExpensesStatus: 'Secure' | 'Warning' | 'Breached';
  activeMissions: Mission[];
  history: { action: string; timestamp: Date; xpGained: number }[];
  completeMission: (missionId: string, optionIndex: number) => void;
}

export const useSimulationStore = create<SimulationState>((set) => ({
  healthScore: 78,
  xp: 350,
  level: 3,
  currentBudget: 4500,
  spendingLimit: 2000,
  debtRatio: 15,
  antExpensesStatus: 'Warning',
  activeMissions: [
    {
      id: 'm1',
      title: 'Concierto Imprevisto',
      description: 'Tus amigos van al concierto de moda. Cuesta $1,500. ¿Qué haces?',
      xpReward: 50,
      options: [
        { label: 'Tarjetazo (Crédito)', impact: -15, textResponse: 'Usaste crédito. Tu ratio de deuda subió.' },
        { label: 'Usar Ahorros', impact: -5, textResponse: 'Usaste tus ahorros. Tu salud baja ligeramente, pero no hay deuda.' },
        { label: 'No ir', impact: +10, textResponse: 'Ahorraste. +10 de Salud Financiera.' }
      ]
    }
  ],
  history: [
    { action: 'Ahorro semanal', timestamp: new Date(Date.now() - 86400000), xpGained: 20 },
    { action: 'Evitó gasto hormiga', timestamp: new Date(Date.now() - 86400000 * 2), xpGained: 15 }
  ],
  completeMission: (missionId, optionIndex) => set((state) => {
    const mission = state.activeMissions.find(m => m.id === missionId);
    if (!mission) return state;
    
    const option = mission.options[optionIndex];
    
    return {
      activeMissions: state.activeMissions.filter(m => m.id !== missionId),
      healthScore: Math.min(100, Math.max(0, state.healthScore + option.impact)),
      xp: state.xp + mission.xpReward,
      history: [{ action: `Completó: ${mission.title}`, timestamp: new Date(), xpGained: mission.xpReward }, ...state.history]
    };
  })
}));
