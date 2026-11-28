import { useEffect, useState } from "react";
import type { Task } from "../types/task";
import { getTasks } from "../services/taskService";

function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    getTasks().then((data) => setTasks(data));
  }, []);

  return (
    <main>
      <h1>My Tasks</h1>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} - {task.status} ({task.priority})
          </li>
        ))}
      </ul>
    </main>
  );
}

export default TasksPage;