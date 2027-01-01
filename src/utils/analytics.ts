import type { Task, TaskCategory } from "../types/task";

export type CategoryStats = {
  category: TaskCategory;
  total: number;
  completed: number;
};

export type WeeklyStats = {
  day: string;
  completed: number;
};

export function getCompletionRate(tasks: Task[]): number {
  if (tasks.length === 0) {
    return 0;
  }

  const completedTasks = tasks.filter((task) => task.completed).length;

  return Math.round((completedTasks / tasks.length) * 100);
}

export function getCategoryStats(tasks: Task[]): CategoryStats[] {
  const categories: TaskCategory[] = ["Personal", "Work", "Development"];

  return categories.map((category) => {
    const categoryTasks = tasks.filter((task) => task.category === category);

    return {
      category,
      total: categoryTasks.length,
      completed: categoryTasks.filter((task) => task.completed).length,
    };
  });
}

export function getWeeklyStats(tasks: Task[]): WeeklyStats[] {
  const today = new Date();

  // Bu haftanın pazartesi tarihini bul
  const currentDay = today.getDay();
  const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;

  const monday = new Date(today);
  monday.setDate(today.getDate() + mondayOffset);
  monday.setHours(0, 0, 0, 0);

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  return weekDays.map((day, index) => {
    const currentDate = new Date(monday);
    currentDate.setDate(monday.getDate() + index);

    const year = currentDate.getFullYear();
    const month = String(currentDate.getMonth() + 1).padStart(2, "0");
    const date = String(currentDate.getDate()).padStart(2, "0");

    const dateKey = `${year}-${month}-${date}`;

    const completed = tasks.filter(
      (task) => task.completedAt === dateKey,
    ).length;

    return {
      day,
      completed,
    };
  });
}
