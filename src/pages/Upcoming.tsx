import { useTasks } from "../context/TaskContext";
import TaskList from "../components/TaskList/Tasklist";
import { getTodayDate } from "../utils/date";
import "./Pages.css";

function Upcoming() {
  const { tasks } = useTasks();

  const upcomingTasks = tasks
    .filter((task) => task.dueDate > getTodayDate())
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  const completedCount = upcomingTasks.filter((task) => task.completed).length;

  const pendingCount = upcomingTasks.length - completedCount;

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>Upcoming</h1>
        <p>Plan ahead and see what's coming next.</p>
      </header>

      <section className="upcoming-overview">
        <div className="upcoming-stat">
          <span>Upcoming Tasks</span>
          <h3>{upcomingTasks.length}</h3>
          <p>Scheduled for future</p>
        </div>

        <div className="upcoming-stat">
          <span>Completed</span>
          <h3 className="completed-stat">{completedCount}</h3>
          <p>Successfully completed</p>
        </div>

        <div className="upcoming-stat">
          <span>Pending</span>
          <h3 className="pending-stat">{pendingCount}</h3>
          <p>Waiting to be completed</p>
        </div>
      </section>

      <section className="upcoming-list-section">
        <div className="upcoming-list-header">
          <div>
            <h2>Upcoming Tasks</h2>
            <p>Your tasks scheduled for the coming days.</p>
          </div>

          <span className="upcoming-count">{upcomingTasks.length} tasks</span>
        </div>

        <TaskList
          tasks={upcomingTasks}
          emptyMessage="You have no upcoming tasks."
        />
      </section>
    </main>
  );
}

export default Upcoming;
