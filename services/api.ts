import { DashboardData } from '../types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const lexiApi = {
  /**
   * Obtiene la información completa del dashboard para un usuario
   */
  getDashboardData: async (phoneNumber: string): Promise<DashboardData> => {
    const response = await fetch(`${API_BASE_URL}/users/${phoneNumber}/dashboard`);
    if (!response.ok) {
      throw new Error('Error al obtener datos del dashboard');
    }
    return response.json();
  },

  /**
   * Webhook manual (para simulación de desarrollo desde el frontend)
   * Normalmente esto lo llama Twilio/Meta directamente al backend
   */
  simulateWhatsAppMessage: async (from: string, body: string) => {
    const response = await fetch(`${API_BASE_URL}/webhook/whatsapp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ From: from, Body: body })
    });
    return response.json();
  },

  /**
   * Endpoint para disparar una misión al usuario (modo gamificación)
   */
  triggerMission: async (phoneNumber: string, missionType: string) => {
    const response = await fetch(`${API_BASE_URL}/simulation/trigger-mission`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phoneNumber, missionType })
    });
    return response.json();
  }
};
