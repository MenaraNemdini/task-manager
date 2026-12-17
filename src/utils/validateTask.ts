import type { TaskInput } from "../types/task";

// One optional error message per field
export type TaskErrors = Partial<Record<keyof TaskInput, string>>;

export function validateTask(values: TaskInput): TaskErrors {
  const errors: TaskErrors = {};
  const title = values.title.trim();

  // Rules 1-3: title is required, at least 3 characters, at most 60
  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length < 3) {
    errors.title = "Title must be at least 3 characters.";
  } else if (title.length > 60) {
    errors.title = "Title must be 60 characters or fewer.";
  }

  // Rule 4: description has a maximum length
  if (values.description.length > 200) {
    errors.description = "Description must be 200 characters or fewer.";
  }

  // Rule 5: a due date must be chosen
  if (!values.dueDate) {
    errors.dueDate = "Please choose a due date.";
  }

  return errors;
}
