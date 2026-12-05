import { httpGet } from './client';
import type { Task } from '../types';

export async function fetchTasks(): Promise<Task[]> {
  const data = await httpGet('/tasks');
  return data as Task[];
}

export async function createTask(todo: string): Promise<Task> {
  const response = await fetch('http://localhost:3000/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todo }),
  });
  return response.json();
}