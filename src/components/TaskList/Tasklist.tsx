import TaskCard from "../TaskCard/TaskCard";
import type { Task } from "../../types/task";
import "./TaskList.css";

type TaskListProps = {
  tasks: Task[];
  emptyMessage?: string;
};

function TaskList({
  tasks,
  emptyMessage = "No tasks found.",
}: TaskListProps) {
  if (tasks.length === 0) {
    return <p className="empty-message">{emptyMessage}</p>;
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
        />
      ))}
    </div>
  );
}

export default TaskList;