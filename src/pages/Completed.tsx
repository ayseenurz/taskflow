import { useTasks } from "../components/context/TaskContext";
import TaskList from "../components/TaskList/Tasklist";
import "./Pages.css";

function Completed() {
  const { tasks } = useTasks();

  const completedTasks = tasks.filter(
    (task) => task.completed
  );

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>Completed</h1>
        <p>Take a look at everything you have accomplished.</p>
      </header>

      <TaskList
        tasks={completedTasks}
        emptyMessage="You haven't completed any tasks yet."
      />
    </main>
  );
}

export default Completed;