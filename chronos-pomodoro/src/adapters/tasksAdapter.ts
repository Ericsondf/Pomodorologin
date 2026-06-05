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

export const tasksAdapter = {
  async getTasks() {
    const response = await fetch(`${API_URL}/tasks`, { headers: authHeaders() });
    if (!response.ok) throw new Error('Erro ao buscar tarefas');
    return response.json();
  },

  async createTask(task: {
    id: string;
    name: string;
    duration: number;
    type: string;
    startDate: number;
  }) {
    const response = await fetch(`${API_URL}/tasks`, {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(task),
    });
    if (!response.ok) throw new Error('Erro ao criar tarefa');
    return response.json();
  },

  async completeTask(id: string, completeDate: number) {
    const response = await fetch(`${API_URL}/tasks/${id}/complete`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ completeDate }),
    });
    if (!response.ok) throw new Error('Erro ao completar tarefa');
    return response.json();
  },

  async interruptTask(id: string, interruptDate: number) {
    const response = await fetch(`${API_URL}/tasks/${id}/interrupt`, {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({ interruptDate }),
    });
    if (!response.ok) throw new Error('Erro ao interromper tarefa');
    return response.json();
  },

  async deleteTasks() {
    const response = await fetch(`${API_URL}/tasks`, {
      method: 'DELETE',
      headers: authHeaders(),
    });
    if (!response.ok && response.status !== 204)
      throw new Error('Erro ao deletar tarefas');
  },
};
