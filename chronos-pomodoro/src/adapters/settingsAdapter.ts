const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3333';

function getToken(): string {
  return sessionStorage.getItem('chronos-auth-token') || '';
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${getToken()}`,
  };
}

export const settingsAdapter = {
  async getSettings() {
    const response = await fetch(`${API_URL}/settings`, {
      headers: authHeaders(),
    });
    if (!response.ok) throw new Error('Erro ao buscar configurações');
    return response.json();
  },

  async saveSettings(data: {
    workTime: number;
    shortBreakTime: number;
    longBreakTime: number;
  }) {
    const response = await fetch(`${API_URL}/settings`, {
      method: 'PUT',
      headers: authHeaders(),
      body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Erro ao salvar configurações');
    return response.json();
  },
};
