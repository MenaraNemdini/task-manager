import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { Task, TaskInput } from "../types/task";
import { getTaskById, updateTask } from "../services/taskService";
import TaskForm from "../components/TaskForm";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

function EditTaskPage() {
  const { id } = useParams(); // the :id from /tasks/:id/edit
  const navigate = useNavigate();
  const [task, setTask] = useState<Task | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getTaskById(Number(id))
      .then((data) => setTask(data))
      .catch((err) => {
        setError(err instanceof Error ? err.message : "Something went wrong");
      })
      .finally(() => setLoading(false));
  }, [id]);

  async function handleUpdate(values: TaskInput) {
    if (!task) return;
    await updateTask(task.id, values);
    navigate(`/tasks/${task.id}`);
  }

  if (loading) return <Spinner label="Loading task..." />;
  if (error) return <ErrorMessage message={error} />;
  if (!task) return null;

  // The form starts pre-filled with the task's current details
  const initialValues: TaskInput = {
    title: task.title,
    description: task.description,
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate,
  };

  return (
    <section>
      <h1>Edit task</h1>
      <TaskForm initialValues={initialValues} submitLabel="Save changes" onSubmit={handleUpdate} />
    </section>
  );
}

export default EditTaskPage;