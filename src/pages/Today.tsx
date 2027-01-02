import { useTasks } from "../context/TaskContext";
import { getTodayDate } from "../utils/date";
import TaskList from "../components/TaskList/Tasklist";
import "./Pages.css";

function Today() {
  const { tasks } = useTasks();

  const todayTasks = tasks.filter((task) => task.dueDate === getTodayDate());

  const completedCount = todayTasks.filter((task) => task.completed).length;

  const pendingCount = todayTasks.length - completedCount;

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>Today</h1>
        <p>Focus on what needs to be done today.</p>
      </header>

      <section className="today-overview">
        <div className="today-stat">
          <span>Today's Tasks</span>
          <h3>{todayTasks.length}</h3>
          <p>Scheduled for today</p>
        </div>

        <div className="today-stat">
          <span>Completed</span>
          <h3 className="completed-stat">{completedCount}</h3>
          <p>Successfully completed</p>
        </div>

        <div className="today-stat">
          <span>Pending</span>
          <h3 className="pending-stat">{pendingCount}</h3>
          <p>Waiting to be completed</p>
        </div>
      </section>

      <section className="today-list-section">
        <div className="today-list-header">
          <div>
            <h2>Today's Focus</h2>
            <p>Tasks scheduled for today.</p>
          </div>

          <span className="today-count">{todayTasks.length} tasks</span>
        </div>

        <TaskList
          tasks={todayTasks}
          emptyMessage="You have no tasks scheduled for today."
        />
      </section>
    </main>
  );
}

export default Today;
