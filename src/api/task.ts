import { httpGet } from './client';
import type { Task } from '../types';

export async function fetchTasks(): Promise<Task[]> {
  const data = await httpGet('/todos');
  if (typeof data !== 'object' || data === null) {
    throw new Error('Некорректный ответ от сервера');
  }

  if (!('todos' in data) || !Array.isArray(data.todos)) {
    throw new Error('В ответе нет массива задач');
  }

  return data.todos as Task[];
}