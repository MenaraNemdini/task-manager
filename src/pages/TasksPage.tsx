import { useEffect, useState } from "react";
import type { Task } from "../types/task";
import { deleteTask, getTasks } from "../services/taskService";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import TaskCard from "../components/TaskCard";

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    getTasks()
      .then((data) => setTasks(data))
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Something went wrong");
      })
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(id: number) {
    setActionError(null);
    try {
      await deleteTask(id);
      // Remove it from the screen straight away, no refresh needed
      setTasks((current) => current.filter((t) => t.id !== id));
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Could not delete the task"
      );
    }
  }

  if (loading) return <Spinner label="Loading your tasks..." />;
  if (error) return <ErrorMessage message={error} />;
  if (tasks.length === 0) {
    return <EmptyState message="No tasks yet. Add your first one!" />;
  }

  return (
    <section>
      <h1>My Tasks</h1>
      <p>
        Note: this demo keeps your changes in memory only, so refreshing the
        page resets them.
      </p>
      {actionError && <ErrorMessage message={actionError} />}
      <ul>
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={handleDelete} />
        ))}
      </ul>
    </section>
  );
}

export default TasksPage;