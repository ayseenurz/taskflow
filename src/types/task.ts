export type TaskFilter =
  | "all"
  | "today"
  | "upcoming"
  | "completed";

export type TaskCategory =
  | "Personal"
  | "Work"
  | "Development";

export type Task = {
  id: number;
  title: string;
  description: string;
  category: TaskCategory;
  completed: boolean;
  dueDate: string;
};