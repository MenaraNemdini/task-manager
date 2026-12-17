import type { Task, TaskInput } from "../types/task";

const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;
const DELAY_MS = 600; // fake network delay so loading states are visible

// In-memory copy of the data, acting as our pretend "server".
// It is filled once from the JSON file and lost when the page refreshes.
let tasksCache: Task[] | null = null;

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

// Loads the JSON file the first time, then reuses the copy in memory
async function loadTasks(): Promise<Task[]> {
  if (!tasksCache) {
    const response = await fetch(TASKS_URL);
    if (!response.ok) {
      throw new Error(`Could not load tasks (status ${response.status})`);
    }
    tasksCache = (await response.json()) as Task[];
  }
  return tasksCache; //tasksCache is the pretend server's memory. loadTasks fills it from the JSON once
}

// READ (all)
export async function getTasks(): Promise<Task[]> {
  await wait(DELAY_MS);
  const tasks = await loadTasks();
  return [...tasks]; // return a copy so React state is never the cache itself
}

// READ (one)
export async function getTaskById(id: number): Promise<Task> {
  const tasks = await getTasks();
  const task = tasks.find((t) => t.id === id);
  if (!task) {
    throw new Error("That task does not exist");
  }
  return task;
}

// CREATE
export async function createTask(input: TaskInput): Promise<Task> {
  await wait(DELAY_MS);
  const tasks = await loadTasks();
  const nextId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const newTask: Task = { id: nextId, ...input };
  tasks.push(newTask);
  return newTask;
}

// UPDATE
export async function updateTask(id: number, input: TaskInput): Promise<Task> {
  await wait(DELAY_MS);
  const tasks = await loadTasks();
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    throw new Error("That task does not exist");
  }
  const updated: Task = { id, ...input };
  tasks[index] = updated;
  return updated;
}

// DELETE
export async function deleteTask(id: number): Promise<void> {
  await wait(DELAY_MS);
  const tasks = await loadTasks();
  if (!tasks.some((t) => t.id === id)) {
    throw new Error("That task does not exist");
  }
  tasksCache = tasks.filter((t) => t.id !== id);
}