import type { Task } from "../../types/task";
import "./TaskCard.css";

type TaskCardProps = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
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

        <button onClick={() => onToggle(task.id)}>
          {task.completed ? "Undo" : "Complete"}
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(task.id)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskCard;