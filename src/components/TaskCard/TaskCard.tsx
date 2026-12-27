import { useTasks } from "../context/TaskContext";
import type { Task } from "../../types/task";
import "./TaskCard.css";

type TaskCardProps = {
  task: Task;
};

function TaskCard({ task }: TaskCardProps) {
  const { toggleTask, deleteTask } = useTasks();

  return (
    <article className="task-card">
      <div className="task-card-content">
        <h3 className={task.completed ? "completed" : ""}>
          {task.title}
        </h3>

        <p>{task.description}</p>

        <span className="task-category">{task.category}</span>
      </div>

      <div className="task-card-actions">
        <span className="task-status">
          {task.completed ? "Completed" : "In Progress"}
        </span>

        <button onClick={() => toggleTask(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-button"
          onClick={() => deleteTask(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;