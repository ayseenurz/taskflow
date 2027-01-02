import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList/Tasklist";
import "./Pages.css";

function Completed() {
  const { tasks } = useTasks();

  const completedTasks = tasks
    .filter((task) => task.completed)
    .sort((a, b) => {
      return (b.completedAt ?? "").localeCompare(a.completedAt ?? "");
    });

  const completedCount = completedTasks.length;
  const pendingCount = tasks.length - completedCount;

  const completionRate =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>Completed</h1>
        <p>Take a look at everything you have accomplished.</p>
      </header>

      <section className="completed-overview">
        <div className="completed-stat-card">
          <span>Completed Tasks</span>
          <h3 className="completed-stat">{completedCount}</h3>
          <p>Successfully completed</p>
        </div>

        <div className="completed-stat-card">
          <span>Completion Rate</span>
          <h3>{completionRate}%</h3>
          <p>Overall task progress</p>
        </div>

        <div className="completed-stat-card">
          <span>Remaining Tasks</span>
          <h3 className="pending-stat">{pendingCount}</h3>
          <p>Still waiting to be done</p>
        </div>
      </section>

      <section className="completed-list-section">
        <div className="completed-list-header">
          <div>
            <h2>Completed Tasks</h2>
            <p>All the tasks you have finished.</p>
          </div>

          <span className="completed-count">{completedCount} tasks</span>
        </div>

        <TaskList
          tasks={completedTasks}
          emptyMessage="You haven't completed any tasks yet."
        />
      </section>
    </main>
  );
}

export default Completed;
