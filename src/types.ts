export interface Task {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface ColumnType {
  id: string;
  title: string;
}

export type LoadState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error'; message: string };

export type NewTask = Omit<Task, 'id'>;
export type TaskPreview = Pick<Task, 'id' | 'todo' | 'completed'>;
export type ColumnTitles = Record<string, string>;
export interface UiTask extends Task {
  isSelected?: boolean;
}
