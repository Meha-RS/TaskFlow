import type { Task } from '../types';

export const filterTasks = (
  tasks: Task[],
  search: string,
  selectedColumn: string,
  columnId: string
): Task[] => {
  let result = tasks;
  
  if(columnId === 'progress')
    return [];  
  if (columnId === 'todo') {
    result = result.filter((t) => !t.completed);
  } else if (columnId === 'done') {
    result = result.filter((t) => t.completed);
  }

  const isFilteringThisColumn = search && (selectedColumn === 'all' || selectedColumn === columnId);
  if (isFilteringThisColumn) {
    result = result.filter((task) =>
      task.todo.toLowerCase().includes(search.toLowerCase())
    );
  }

  return result;
};

export const calculateStats = (tasks: Task[]) => {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  const todo = total - done;
  const progress = total === 0 ? 0 : Math.round((done / total) * 100);

  return { total, done, todo, progress };
};