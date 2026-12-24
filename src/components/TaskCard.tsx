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
    <li className="task-card">
      <div className="task-card__info">
        <Link to={`/tasks/${task.id}`}>{task.title}</Link>
        <span className="badge">{task.status}</span>
        <span className="badge">{task.priority} priority</span>
      </div>

      <div className="task-card__actions">
        {confirming ? (
          <>
            <span role="alert">Delete this task?</span>
            <button
              type="button"
              className="btn-danger"
              onClick={() => onDelete(task.id)}
            >
              Yes, delete
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            type="button"
            className="btn-danger"
            onClick={() => setConfirming(true)}
          >
            Delete
          </button>
        )}
      </div>
    </li>
  );
}

export default TaskCard;