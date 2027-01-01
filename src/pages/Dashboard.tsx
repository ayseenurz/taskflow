import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import type {
  TaskFilter,
  TaskCategory,
  TaskPriority,
  Task,
} from "../types/task";

import { getCompletionRate } from "../utils/analytics";

import "./Dashboard.css";

import StatCard from "../components/StatCard/StatCard";
import TaskCard from "../components/TaskCard/TaskCard";

import { useTasks } from "../context/TaskContext";
import { getTodayDate } from "../utils/date";

import { getWeeklyStats } from "../utils/analytics";

// Sıralama seçenekleri
type TaskSort = "newest" | "oldest" | "priority" | "dueDate";

function Dashboard() {
  const { tasks, addTask } = useTasks();

  // Filtreleme state'leri
  const [activeFilter, setActiveFilter] = useState<TaskFilter>("all");

  const [activeCategory, setActiveCategory] = useState<TaskCategory | "All">(
    "All",
  );

  // Sıralama state'i
  const [sortBy, setSortBy] = useState<TaskSort>("newest");

  // Form state'leri
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState(getTodayDate());

  const [category, setCategory] = useState<TaskCategory>("Personal");

  const [priority, setPriority] = useState<TaskPriority>("Medium");

  // Arama state'leri
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Debounce arama
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);

    return () => clearTimeout(timer);
  }, [search]);

  // Yeni görev ekleme
  function handleAddTask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return;
    }

    addTask({
      title: trimmedTitle,
      description: description.trim(),
      category,
      priority,
      dueDate,
    });

    setTitle("");
    setDescription("");
    setCategory("Personal");
    setPriority("Medium");
    setDueDate(getTodayDate());
  }

  // İstatistikler
  const completedCount = tasks.filter((task) => task.completed).length;

  const inProgressCount = tasks.length - completedCount;

  // Analytics hesaplamaları
  const completionRate = getCompletionRate(tasks);
  const pendingCount = tasks.length - completedCount;

  const weeklyStats = getWeeklyStats(tasks);

  const maxWeeklyCompleted = Math.max(
    ...weeklyStats.map((day) => day.completed),
    1,
  );

  const today = getTodayDate();

  // Önce arama ve filtreleme
  const filteredTasks = tasks.filter((task) => {
    const searchValue = debouncedSearch.toLowerCase().trim();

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
    } else if (activeFilter === "overdue") {
      matchesStatus = task.dueDate < today && !task.completed;
    }

    return matchesSearch && matchesCategory && matchesStatus;
  });

  // Filtrelenen görevleri sırala
  const priorityOrder: Record<TaskPriority, number> = {
    High: 1,
    Medium: 2,
    Low: 3,
  };

  const sortedTasks = [...filteredTasks].sort((a, b) => {
    if (sortBy === "priority") {
      return (
        priorityOrder[a.priority ?? "Medium"] -
        priorityOrder[b.priority ?? "Medium"]
      );
    }

    if (sortBy === "dueDate") {
      return a.dueDate.localeCompare(b.dueDate);
    }

    if (sortBy === "newest") {
      return b.id - a.id;
    }

    if (sortBy === "oldest") {
      return a.id - b.id;
    }

    return 0;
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

      {/* Analytics Overview */}
      <section className="analytics-section">
        <div className="analytics-section-header">
          <div>
            <h2>Analytics Overview</h2>
            <p>Track your productivity and progress.</p>
          </div>
        </div>

        <div className="analytics-cards">
          <div className="analytics-card">
            <div className="analytics-card-header">
              <span>Completion Rate</span>
              <span className="analytics-icon purple-icon">%</span>
            </div>

            <h3>{completionRate}%</h3>

            <div className="analytics-progress">
              <div
                className="analytics-progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>

            <p>Percentage of completed tasks</p>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <span>Completed Tasks</span>
              <span className="analytics-icon green-icon">✓</span>
            </div>

            <h3>{completedCount}</h3>

            <p>Successfully completed tasks</p>
          </div>

          <div className="analytics-card">
            <div className="analytics-card-header">
              <span>Pending Tasks</span>
              <span className="analytics-icon orange-icon">◷</span>
            </div>

            <h3>{pendingCount}</h3>

            <p>Tasks waiting to be completed</p>
          </div>
        </div>
      </section>

      {/* Weekly Productivity */}
      <section className="weekly-productivity-section">
        <div className="weekly-section-header">
          <div>
            <h2>Weekly Productivity</h2>
            <p>Track your completed tasks throughout the week.</p>
          </div>
        </div>

        <div className="weekly-chart">
          {weeklyStats.map((day) => {
            const barHeight = (day.completed / maxWeeklyCompleted) * 100;

            return (
              <div className="weekly-chart-item" key={day.day}>
                <span className="weekly-chart-count">{day.completed}</span>

                <div className="weekly-chart-bar-container">
                  <div
                    className="weekly-chart-bar"
                    style={{
                      height: `${Math.max(barHeight, 3)}%`,
                    }}
                  />
                </div>

                <span className="weekly-chart-day">{day.day}</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Add Task */}
      <section className="add-task-section">
        <h2>Add New Task</h2>

        <form onSubmit={handleAddTask}>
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

          <select
            value={category}
            onChange={(event) =>
              setCategory(event.target.value as TaskCategory)
            }
          >
            <option value="Personal">Personal</option>
            <option value="Work">Work</option>
            <option value="Development">Development</option>
          </select>

          <select
            value={priority}
            onChange={(event) =>
              setPriority(event.target.value as TaskPriority)
            }
          >
            <option value="Low">Low Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="High">High Priority</option>
          </select>

          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            required
          />

          <button type="submit">Add Task</button>
        </form>
      </section>

      {/* Filters and Sorting */}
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
            className={activeFilter === "overdue" ? "active" : ""}
            onClick={() => setActiveFilter("overdue")}
          >
            Overdue
          </button>

          <button
            type="button"
            className={activeFilter === "completed" ? "active" : ""}
            onClick={() => setActiveFilter("completed")}
          >
            Completed
          </button>
        </div>

        <div className="filter-options">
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

          <select
            value={sortBy}
            onChange={(event) => setSortBy(event.target.value as TaskSort)}
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="priority">Priority: High to Low</option>
            <option value="dueDate">Due Date: Earliest First</option>
          </select>
        </div>
      </section>

      {/* Task List */}
      <section className="tasks-section">
        <h2>My Tasks</h2>

        <div className="task-list">
          {sortedTasks.length > 0 ? (
            sortedTasks.map((task) => <TaskCard key={task.id} task={task} />)
          ) : (
            <p className="empty-message">No tasks found.</p>
          )}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
