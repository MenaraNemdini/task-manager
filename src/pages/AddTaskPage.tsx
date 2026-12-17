import { useNavigate } from "react-router-dom";
import type { TaskInput } from "../types/task";
import { createTask } from "../services/taskService";
import TaskForm from "../components/TaskForm";

// A blank task for the empty form to start from
const emptyTask: TaskInput = {
  title: "",
  description: "",
  status: "todo",
  priority: "medium",
  dueDate: "",
};

function AddTaskPage() {
  const navigate = useNavigate();

  async function handleCreate(values: TaskInput) {
    await createTask(values);
    navigate("/"); // back to the list, which now includes the new task
  }

  return (
    <section>
      <h1>Add a task</h1>
      <TaskForm initialValues={emptyTask} submitLabel="Add task" onSubmit={handleCreate} />
    </section>
  );
}

export default AddTaskPage;