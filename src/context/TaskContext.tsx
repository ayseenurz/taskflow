
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { ReactNode } from "react";
import type { Task } from "../types/task";

type TaskData = Omit<Task, "id" | "completed" | "completedAt">;

type TaskContextType = {
  tasks: Task[];
  addTask: (task: TaskData) => void;
  updateTask: (taskId: number, taskData: TaskData) => void;
  toggleTask: (taskId: number) => void;
  deleteTask: (taskId: number) => void;
};

const TaskContext = createContext<TaskContextType | undefined>(
  undefined
);

function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function getInitialTasks(): Task[] {
  const savedTasks = localStorage.getItem("taskflow-tasks");

  if (savedTasks) {
    try {
      const parsedTasks = JSON.parse(savedTasks) as Task[];

      return parsedTasks.map((task) => ({
        ...task,
        priority: task.priority ?? "Medium",
        dueDate: task.dueDate || getTodayDate(),
      }));
    } catch {
      console.error("Saved tasks could not be parsed.");
    }
  }

  return [
    {
      id: 1,
      title: "Design dashboard",
      description: "Create the main dashboard interface",
      category: "Development",
      completed: false,
      priority: "Medium",
      dueDate: getTodayDate(),
    },
    {
      id: 2,
      title: "Complete project documentation",
      description: "Prepare the project README file",
      category: "Work",
      completed: true,
      priority: "High",
      dueDate: getTodayDate(),
    },
    {
      id: 3,
      title: "Read 20 pages",
      description: "Continue reading the current book",
      category: "Personal",
      completed: false,
      priority: "Low",
      dueDate: getTodayDate(),
    },
  ];
}

type TaskProviderProps = {
  children: ReactNode;
};

export function TaskProvider({ children }: TaskProviderProps) {
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);

  // Görevler değiştiğinde localStorage güncellenir.
  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Yeni görev ekleme
  function addTask(taskData: TaskData) {
    const newTask: Task = {
      ...taskData,
      id: Date.now(),
      completed: false,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
  }

  // Mevcut görevi güncelleme
  function updateTask(taskId: number, taskData: TaskData) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId
          ? { ...task, ...taskData }
          : task
      )
    );
  }

  // Görevi tamamlama veya geri alma
  function toggleTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) => {
        if (task.id !== taskId) {
          return task;
        }

        const isNowCompleted = !task.completed;

        return {
          ...task,
          completed: isNowCompleted,
          completedAt: isNowCompleted ? getTodayDate() : undefined,
        };
      })
    );
  }

  // Görev silme
  function deleteTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId)
    );
  }

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        updateTask,
        toggleTask,
        deleteTask,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TaskContext);

  if (context === undefined) {
    throw new Error("useTasks must be used within a TaskProvider");
  }

  return context;
}
