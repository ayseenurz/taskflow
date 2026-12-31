import { useState } from "react";

import { useTasks } from "../../context/TaskContext";
import type { Task, TaskCategory, TaskPriority } from "../../types/task";

import "./TaskCard.css";

import ConfirmDialog from "../ConfirmDialog/ConfirmDialog";

type TaskCardProps = {
  task: Task;
  onDelete?: () => void;
};

function TaskCard({ task, onDelete }: TaskCardProps) {
  const { toggleTask, deleteTask, updateTask } = useTasks();

  // Düzenleme formunun açık/kapalı durumunu tutar.
  const [isEditing, setIsEditing] = useState(false);

  // Form alanlarının state'leri
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [category, setCategory] = useState<TaskCategory>(task.category);
  const [priority, setPriority] = useState<TaskPriority>(task.priority);
  const [dueDate, setDueDate] = useState(task.dueDate);

  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const priorityClass = (task.priority ?? "Medium").toLowerCase();

  // Düzenleme işlemini kaydet
  function handleUpdateTask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    updateTask(task.id, {
      title: title.trim(),
      description: description.trim(),
      category,
      priority,
      dueDate,
    });

    setIsEditing(false);
  }

  // Düzenlemeyi iptal et ve eski bilgileri geri yükle
  function handleCancelEdit() {
    setTitle(task.title);
    setDescription(task.description);
    setCategory(task.category);
    setPriority(task.priority ?? "Medium");
    setDueDate(task.dueDate);

    setIsEditing(false);
  }

  function handleDeleteClick() {
    setIsDeleteDialogOpen(true);
  }

  function handleConfirmDelete() {
    deleteTask(task.id);
    setIsDeleteDialogOpen(false);
    onDelete?.();
  }

  return (
    <article className={`task-card ${task.completed ? "task-completed" : ""}`}>
      {isEditing ? (
        <form className="edit-task-form" onSubmit={handleUpdateTask}>
          <h3>Edit Task</h3>

          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Task title"
            required
          />

          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Task description"
            rows={3}
          />

          <div className="edit-task-row">
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as TaskCategory)
              }
            >
              <option value="Personal">Personal</option>
              <option value="Work">Work</option>
              <option value="Development">Development</option>
            </select>

            <select
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TaskPriority)
              }
            >
              <option value="Low">Low Priority</option>
              <option value="Medium">Medium Priority</option>
              <option value="High">High Priority</option>
            </select>
          </div>

          <input
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            required
          />

          <div className="edit-task-actions">
            <button type="submit" className="save-button">
              Save Changes
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={handleCancelEdit}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <div className="task-card-content">
            <div className="task-card-top">
              <span className="task-category">{task.category}</span>

              <span className={`task-priority ${priorityClass}`}>
                {task.priority ?? "Medium"}
              </span>
            </div>

            <h3 className={task.completed ? "completed" : ""}>{task.title}</h3>

            {task.description && (
              <p className="task-description">{task.description}</p>
            )}

            <span className="task-due-date">Due: {task.dueDate}</span>
          </div>

          <div className="task-card-actions">
            <span className="task-status">
              {task.completed ? "Completed" : "In Progress"}
            </span>

            <button type="button" onClick={() => setIsEditing(true)}>
              Edit
            </button>

            <button type="button" onClick={() => toggleTask(task.id)}>
              {task.completed ? "Undo" : "Complete"}
            </button>

            <button
              type="button"
              className="delete-button"
              onClick={handleDeleteClick}
            >
              Delete
            </button>
          </div>
        </>
      )}
      <ConfirmDialog
        isOpen={isDeleteDialogOpen}
        title="Delete Task?"
        message={`Are you sure you want to delete "${task.title}"? This action cannot be undone.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsDeleteDialogOpen(false)}
      />
    </article>
  );
}

export default TaskCard;
