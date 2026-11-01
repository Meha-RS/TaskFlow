import type { ColumnTitles } from '../types';
import Column from "./Column";
import { useStore } from '@/store/useStore';
import type { Task, ColumnType } from '../types';

interface BoardProps {
  columns: ColumnType[];
}


function Board({ columns }: BoardProps){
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
                let columnTask: Task[] = [];
                if(column.id === 'todo'){
                    columnTask = tasks.filter((t) => !t.completed);
                } else if(column.id === 'done'){
                    columnTask = tasks.filter((t) => t.completed);
                }

                const isFilteringThisColumn = search && (selectedColumn == 'all' || selectedColumn === column.id);

                if(isFilteringThisColumn){
                    columnTask = columnTask.filter((task) =>
                    task.todo.toLowerCase().includes(search.toLowerCase())
                );
                }

                return (
                    <Column
                        key={column.id}
                        title={columnTitles[column.id] || column.title}
                        tasks={columnTask}
                        search={isFilteringThisColumn ? search : ''}
                    />
                );
            })}
        </div>
    );
}

export default Board;