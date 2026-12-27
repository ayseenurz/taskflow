import { useTasks } from "../components/context/TaskContext";
import { getTodayDate } from "../utils/date";
import TaskList from '../components/TaskList/Tasklist';
import "./Pages.css";

function Today() {
  const { tasks } = useTasks();

  const todayTasks = tasks.filter(
    (task) => task.dueDate === getTodayDate()
  );

  return (
    <main className="tasks-page">
      <header className="page-header">
        <h1>Today</h1>
        <p>Tasks you need to focus on today.</p>
      </header>

      <TaskList
        tasks={todayTasks}
        emptyMessage="You have no tasks scheduled for today."
      />
    </main>
  );
}

export default Today;