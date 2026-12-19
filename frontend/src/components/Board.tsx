import type { ColumnTitles } from '../types';
import Column from "@components/Column";
import { useStore } from '@/store/useStore';
import type { Task, ColumnType } from '../types';
import { filterTasks } from '@utils/taskUtils';

interface BoardProps {
  columns: ColumnType[];
  onDeleteTask: (id: string) => void;
  onToggleTask: (id: string, currentStatus: boolean) => void;
}


function Board({ columns, onDeleteTask, onToggleTask }: BoardProps) {
    const tasks = useStore((state) => state.tasks);
    const search = useStore((state) => state.search);
    const selectedColumn = useStore((state) => state.selectedColumn);
    const columnTitles: ColumnTitles = {
        todo: 'Ожидание',
        progress: 'В процессе',
        done: 'Выполненные',
    };
    
    return(
        <div style={{ 
            display: 'flex', 
            gap: '20px', 
            padding: '20px', 
            justifyContent: 'center', 
            alignItems: 'flex-start' 
        }}>
            {columns.map((column) =>{
                const columnTask = filterTasks(tasks, search, selectedColumn, column.id);

                return (
                    <Column
                        key={column.id}
                        title={columnTitles[column.id] || column.title}
                        tasks={columnTask}
                        search={search && (selectedColumn === 'all' || selectedColumn === column.id) ? search : ''}
                        onDeleteTask={onDeleteTask}
                        onToggleTask={onToggleTask}
                    />
                );
            })}
        </div>
    );
}

export default Board;