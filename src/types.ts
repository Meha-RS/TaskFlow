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