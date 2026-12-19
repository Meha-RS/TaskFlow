import { httpGet } from './client';
import type { Task } from '../types';

export async function fetchTasks(): Promise<Task[]> {
  const data: any = await httpGet('/tasks');
  
  const formattedTasks = data.map((task: any) => ({
    ...task,
    id: task._id,
  }));
  return formattedTasks as Task[];
}

export async function createTask(todo: string): Promise<Task> {
  const response = await fetch('http://localhost:3000/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ todo }),
  });
  return response.json();
}

export async function deleteTask(id: string): Promise<void> {
  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: 'DELETE',
  });
}

export async function updateTask(id: string, data: { completed?: boolean; todo?: string }): Promise<void> {
  await fetch(`http://localhost:3000/tasks/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}