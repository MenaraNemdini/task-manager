import { useState } from "react";
import { Link } from "react-router-dom";
import type { Task } from "../types/task";

interface TaskCardProps {
  task: Task;
  onDelete: (id: number) => void;
}

function TaskCard({ task, onDelete }: TaskCardProps) {
  // Local UI state: only this card cares whether it is asking for confirmation
  const [confirming, setConfirming] = useState(false);

  return (
    <li>
      <Link to={`/tasks/${task.id}`}>{task.title}</Link> - {task.status} (
      {task.priority}){" "}
      {confirming ? (
        <span role="alert">
          Delete this task?{" "}
          <button type="button" onClick={() => onDelete(task.id)}>
            Yes, delete
          </button>{" "}
          <button type="button" onClick={() => setConfirming(false)}>
            Cancel
          </button>
        </span>
      ) : (
        <button type="button" onClick={() => setConfirming(true)}>
          Delete
        </button>
      )}
    </li>
  );
}

export default TaskCard;