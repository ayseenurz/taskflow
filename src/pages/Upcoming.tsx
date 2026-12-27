import { useTasks } from "../components/context/TaskContext";
import TaskList from '../components/TaskList/Tasklist';
import { getTodayDate } from "../utils/date";
import "./Pages.css";

function Upcoming() {
  const { tasks } = useTasks();

  const upcomingTasks = tasks.filter(
    (task) =>
      task.dueDate > getTodayDate() && !task.completed
  );

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>Upcoming</h1>
        <p>Plan ahead and see what's coming next.</p>
      </header>

      <TaskList
        tasks={upcomingTasks}
        emptyMessage="You have no upcoming tasks."
      />
    </main>
  );
}

export default Upcoming;