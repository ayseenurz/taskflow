import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList/Tasklist";
import "./Pages.css";

function MyTasks() {
  const { tasks } = useTasks();

  const completedCount = tasks.filter((task) => task.completed).length;

  const pendingCount = tasks.length - completedCount;

  return (
    <main className="tasks-page">
      <header className="page-header">
        <div>
          <h1>My Tasks</h1>
          <p>Manage and organize all your tasks in one place.</p>
        </div>
      </header>

      {/* Task Statistics */}
      <section className="my-tasks-overview">
        <div className="my-tasks-stat">
          <span>Total Tasks</span>
          <h3>{tasks.length}</h3>
          <p>All your tasks</p>
        </div>

        <div className="my-tasks-stat">
          <span>Completed</span>
          <h3 className="completed-stat">{completedCount}</h3>
          <p>Successfully completed</p>
        </div>

        <div className="my-tasks-stat">
          <span>Pending</span>
          <h3 className="pending-stat">{pendingCount}</h3>
          <p>Waiting to be completed</p>
        </div>
      </section>

      {/* All Tasks */}
      <section className="my-tasks-list-section">
        <div className="my-tasks-list-header">
          <div>
            <h2>All Tasks</h2>
            <p>Your complete task collection.</p>
          </div>

          <span className="my-tasks-count">{tasks.length} tasks</span>
        </div>

        <TaskList tasks={tasks} emptyMessage="You don't have any tasks yet." />
      </section>
    </main>
  );
}

export default MyTasks;
