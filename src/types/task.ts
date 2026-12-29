export type TaskFilter =
  | "all"
  | "today"
  | "upcoming"
  | "completed"
  | "overdue";

export type TaskCategory =
  | "Personal"
  | "Work"
  | "Development";

export type TaskPriority =
  | "Low"
  | "Medium"
  | "High";

export type Task = {
  id: number;
  title: string;
  description: string;
  category: TaskCategory;
  priority: TaskPriority;
  completed: boolean;
  dueDate: string;
};
