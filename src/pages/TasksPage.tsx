import { useEffect, useState } from "react";
import type { Task } from "../types/task";
import { getTasks } from "../services/taskService";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { Link } from "react-router-dom";

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .catch((err) => {
        // err could be anything, so check it is a real Error first
        setError(err instanceof Error ? err.message : "Something went wrong");
      })
      .finally(() => setLoading(false)); // runs whether it worked or failed
  }, []);

  if (loading) return <Spinner label="Loading your tasks..." />;
  if (error) return <ErrorMessage message={error} />;
  if (tasks.length === 0) {
    return <EmptyState message="No tasks yet. Add your first one!" />;
  }

  return (
    <main>
      <h1>My Tasks</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
             <Link to={`/tasks/${task.id}`}></Link>{task.title} - {task.status} ({task.priority})
          </li>
        ))}
      </ul>
    </main>
  );
}

export default TasksPage;