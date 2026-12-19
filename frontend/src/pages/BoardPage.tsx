import { useState, useEffect } from 'react';
import Board from '@components/Board';
import Input from '@/shared/ui/Input/Input';
import { fetchTasks, createTask, deleteTask, updateTask } from '@/api/task';
import { useStore } from '@/store/useStore';
import type { LoadState, Task } from '../types';

function BoardPage() {
  const [columns] = useState([
    { id: 'todo', title: 'Ожидание' },
    { id: 'progress', title: 'В процессе' },
    { id: 'done', title: 'Выполненные' },
  ]);

  const [loadState, setLoadState] = useState<LoadState<Task[]>>({ status: 'loading' });
  
  const setTasks = useStore((state) => state.setTasks);
  const tasks = useStore((state) => state.tasks);

  const search = useStore((state) => state.search);
  const setSearch = useStore((state) => state.setSearch);
  const selectedColumn = useStore((state) => state.selectedColumn);
  const setSelectedColumn = useStore((state) => state.setSelectedColumn);

  const [newTaskTitle, setNewTaskTitle] = useState('');

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    try {
      await createTask(newTaskTitle);
      setNewTaskTitle('');
      loadTasks();
    } catch (error) {
      console.error('Ошибка при создании задачи', error);
    }
  };

  const handleDeleteTask = async (id: string) => {
  if (confirm('Удалить задачу?')) {
    await deleteTask(id);
    loadTasks();
    }
  };

  const handleToggleTask = async (id: string, currentStatus: boolean) => {
    await updateTask(id, { completed: !currentStatus });
    loadTasks();
  };

  const loadTasks = async () => {
    setLoadState({ status: 'loading' });

    try {
      const fetchedTasks = await fetchTasks();
      setTasks(fetchedTasks);
      setLoadState({ status: 'success', data: fetchedTasks });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Неизвестная ошибка';
      setLoadState({ status: 'error', message });
    }
  };

  useEffect(() => {
    if (tasks.length === 0) {
      loadTasks();
    }}, []); 

  return (
    <div>
      <form onSubmit={handleAddTask} style={{ display: 'flex', gap: '10px', justifyContent: 'center', margin: '20px 0' }}>
        <input 
          type="text" 
          value={newTaskTitle} 
          onChange={(e) => setNewTaskTitle(e.target.value)} 
          placeholder="Новая задача..."
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#2d2d35', color: 'white' }}
        />
        <button type="submit" style={{ padding: '8px 16px', cursor: 'pointer' }}>
          Добавить
        </button>
      </form>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
        />
        <select 
          value={selectedColumn} 
          onChange={(e) => setSelectedColumn(e.target.value)}
          style={{ padding: '8px', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#2d2d35', color: 'white', height: '38px' }}
        >
          <option value="all">Все колонки</option>
          <option value="todo">Ожидание</option>
          <option value="progress">В процессе</option>
          <option value="done">Выполненные</option>
        </select>
      </div>

      <div style={{ margin: '20px', textAlign: 'center' }}>
        <button onClick={loadTasks} disabled={loadState.status === 'loading'}>
          {loadState.status === 'loading' ? 'Загрузка...' : 'Обновить задачи'}
        </button>
      </div>
      {loadState.status !== 'error' && <Board columns={columns} onDeleteTask={handleDeleteTask} onToggleTask={handleToggleTask} />}
    </div>
  );
}

export default BoardPage;