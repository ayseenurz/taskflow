import "./Dashboard.css";
import StatCard from "../components/StatCard/StatCard";
import TaskCard from "../components/TaskCard/TaskCard";
import type { Task } from "../types/task";
import { useEffect, useState } from "react";

function Dashboard() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const savedTasks = localStorage.getItem("taskflow-tasks");

    return savedTasks
      ? (JSON.parse(savedTasks) as Task[])
      : [
          {
            id: 1,
            title: "Design dashboard",
            description: "Create the main dashboard interface",
            category: "Development",
            completed: false,
          },
          {
            id: 2,
            title: "Complete project documentation",
            description: "Prepare the project README file",
            category: "Work",
            completed: true,
          },
          {
            id: 3,
            title: "Read 20 pages",
            description: "Continue reading the current book",
            category: "Personal",
            completed: false,
          },
        ];
  });

  useEffect(() => {
    localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
  }, [tasks]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  function toggleTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    );
  }
  function deleteTask(taskId: number) {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== taskId),
    );
  }
  function addTask(event: React.FormEvent<HTMLFormElement>) {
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
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);

    setTitle("");
    setDescription("");
  }
  const completedCount = tasks.filter((task) => task.completed).length;

  const inProgressCount = tasks.length - completedCount;

  return (
    <main className="dashboard">
      <header className="dashboard-header">
        <h1>Dashboard</h1>
        <input
          className="search-input"
          type="text"
          placeholder="Search tasks..."
        />
      </header>

      <section className="welcome-section">
        <h2>Welcome back!</h2>
        <p>Let's organize your day and get things done.</p>
      </section>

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
      <section className="add-task-section">
        <h2>Add New Task</h2>

        <form onSubmit={addTask}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
          />

          <input
            type="text"
            placeholder="Task description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />

          <button type="submit">Add Task</button>
        </form>
      </section>

      <section className="tasks-section">
        <h2>My Tasks</h2>

        <div className="task-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
