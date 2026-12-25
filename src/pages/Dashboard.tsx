import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import "./Dashboard.css";
import StatCard from "../components/StatCard/StatCard";
import TaskCard from "../components/TaskCard/TaskCard";
import type { Task, TaskFilter, TaskCategory } from "../types/task";

// Bugünün tarihini YYYY-MM-DD formatında döndürür.
function getTodayDate(): string {
  const today = new Date();

  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

// Başlangıç görevleri
function getInitialTasks(): Task[] {
  const savedTasks = localStorage.getItem("taskflow-tasks");

  if (savedTasks) {
    try {
      const parsedTasks: Task[] = JSON.parse(savedTasks);

      return parsedTasks.map((task) => ({
        ...task,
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
      dueDate: getTodayDate(),
    },
    {
      id: 2,
      title: "Complete project documentation",
      description: "Prepare the project README file",
      category: "Work",
      completed: true,
      dueDate: getTodayDate(),
    },
    {
      id: 3,
      title: "Read 20 pages",
      description: "Continue reading the current book",
      category: "Personal",
      completed: false,
      dueDate: getTodayDate(),
    },
  ];
}

function Dashboard() {
  // Filtreleme state'leri
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");

  const [activeCategory, setActiveCategory] = useState<TaskCategory | "All">(
    "All",
  );

  // Görev state'i
  const [tasks, setTasks] = useState<Task[]>(getInitialTasks);

  // Form state'leri
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(getTodayDate());

  // Arama state'leri
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Görevler değiştiğinde localStorage'a kaydet.
  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Arama işlemini 300 ms geciktir.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => {
      clearTimeout(timer);
    };
  }, [search]);

  // Görev tamamlama işlemi
  function toggleTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  // Görev silme işlemi
  function deleteTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }

  // Yeni görev ekleme işlemi
  function addTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      category: "Personal",
      completed: false,
      dueDate,
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);

    setTitle("");
    setDescription("");
    setDueDate(getTodayDate());
  }

  // İstatistikler
  const completedCount = tasks.filter((task) => task.completed).length;

  const inProgressCount = tasks.length - completedCount;

  // Bugünün tarihi
  const today = getTodayDate();

  // Arama, kategori ve durum filtreleme
  const filteredTasks = tasks.filter((task) => {
    const searchValue = debouncedSearch.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(searchValue) ||
      task.description.toLowerCase().includes(searchValue) ||
      task.category.toLowerCase().includes(searchValue);

    const matchesCategory =
      activeCategory === "All" || task.category === activeCategory;

    let matchesStatus = true;

    if (activeFilter === "today") {
      matchesStatus = task.dueDate === today;
    } else if (activeFilter === "upcoming") {
      matchesStatus = task.dueDate > today && !task.completed;
    } else if (activeFilter === "completed") {
      matchesStatus = task.completed;
    }

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <main className="dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <h1>Dashboard</h1>

        <input
          className="search-input"
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </header>

      {/* Welcome */}
      <section className="welcome-section">
        <h2>Welcome back!</h2>
        <p>Let's organize your day and get things done.</p>
      </section>

      {/* Statistics */}
      <section className="overview-section">
        <h2>Overview</h2>

        <div className="stat-card-container">
          <StatCard
            title="Total Tasks"
            value={tasks.length}
            description="All your tasks"
          />

          <StatCard
            title="Completed"
            value={completedCount}
            description="Tasks completed"
          />

          <StatCard
            title="In Progress"
            value={inProgressCount}
            description="Currently working"
          />
        </div>
      </section>

      {/* Add Task */}
      <section className="add-task-section">
        <h2>Add New Task</h2>

        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Task description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            required
          />

          <button type="submit">Add Task</button>
        </form>
      </section>

      {/* Filters */}
      <section className="filter-section">
        <div className="filter-buttons">
          <button
            type="button"
            className={activeFilter === "all" ? "active" : ""}
            onClick={() => setActiveFilter("all")}
          >
            All
          </button>

          <button
            type="button"
            className={activeFilter === "today" ? "active" : ""}
            onClick={() => setActiveFilter("today")}
          >
            Today
          </button>

          <button
            type="button"
            className={activeFilter === "upcoming" ? "active" : ""}
            onClick={() => setActiveFilter("upcoming")}
          >
            Upcoming
          </button>

          <button
            type="button"
            className={activeFilter === "completed" ? "active" : ""}
            onClick={() => setActiveFilter("completed")}
          >
            Completed
          </button>
        </div>

        <select
          value={activeCategory}
          onChange={(event) =>
            setActiveCategory(event.target.value as TaskCategory | "All")
          }
        >
          <option value="All">All Categories</option>
          <option value="Personal">Personal</option>
          <option value="Work">Work</option>
          <option value="Development">Development</option>
        </select>
      </section>

      {/* Task List */}
      <section className="tasks-section">
        <h2>My Tasks</h2>

        <div className="task-list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
              />
            ))
          ) : (
            <p className="empty-message">No tasks found.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
