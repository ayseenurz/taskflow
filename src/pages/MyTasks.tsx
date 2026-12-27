import { useTasks } from "../components/context/TaskContext";
import TaskList from "../components/TaskList/Tasklist";
import "./Pages.css";

function MyTasks() {
  const { tasks } = useTasks();

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>My Tasks</h1>
        <p>Manage all your tasks in one place.</p>
      </header>

      <TaskList
        tasks={tasks}
        emptyMessage="You don't have any tasks yet."
      />
    </main>
  );
}

export default MyTasks;