import type { Task } from "../types/task";

const TASKS_URL = `${import.meta.env.BASE_URL}data/tasks.json`;
const DELAY_MS = 600;

const wait = (ms: number) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function getTasks(): Promise<Task[]> {
  await wait(DELAY_MS);

  const response = await fetch(TASKS_URL);
  if (!response.ok) {
    throw new Error(`Could not load tasks (status ${response.status})`);
  }

  const data: Task[] = await response.json();
  return data;
}