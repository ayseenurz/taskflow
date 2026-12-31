
import type { Task } from "../../types/task";
import TaskCard from "../TaskCard/TaskCard";
import "./TaskDetailModal.css";

type TaskDetailModalProps = {
  task: Task;
  onClose: () => void;
};

function TaskDetailModal({ task, onClose }: TaskDetailModalProps) {
  return (
    <div
      className="task-detail-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="task-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-detail-title"
      >
        <div className="task-detail-header">
          <h2 id="task-detail-title">Task Details</h2>

          <button
            type="button"
            className="task-detail-close"
            onClick={onClose}
            aria-label="Close task details"
          >
            ×
          </button>
        </div>

        <TaskCard task={task} onDelete={onClose} />
      </div>
    </div>
  );
}

export default TaskDetailModal;
