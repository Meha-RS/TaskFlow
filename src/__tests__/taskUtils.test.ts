import { filterTasks, calculateStats } from '@utils/taskUtils';
import type { Task } from '../types';


const mockTasks: Task[] = [
  { id: 1, todo: 'Купить хлеб', completed: false, userId: 1 },
  { id: 2, todo: 'Помыть посуду', completed: true, userId: 1 },
  { id: 3, todo: 'Сделать уроки', completed: false, userId: 2 },
];

describe('filterTasks', () => {
  it('должен находить задачи по поиску', () => {
    const result = filterTasks(mockTasks, 'хлеб', 'all', 'todo');
    expect(result.length).toBe(1);
    expect(result[0].todo).toBe('Купить хлеб');
  });

  it('должен возвращать пустой массив, если ничего не найдено', () => {
    const result = filterTasks(mockTasks, 'самолет', 'all', 'todo');
    expect(result.length).toBe(0);
  });
});

describe('calculateStats', () => {
  it('должен правильно считать статистику', () => {
    const stats = calculateStats(mockTasks);
    expect(stats.total).toBe(3);
    expect(stats.done).toBe(1);
    expect(stats.todo).toBe(2);
    expect(stats.progress).toBe(33);
  });

  it('должен корректно работать с пустым массивом', () => {
    const stats = calculateStats([]);
    expect(stats.total).toBe(0);
    expect(stats.done).toBe(0);
    expect(stats.todo).toBe(0);
    expect(stats.progress).toBe(0);
  });
});