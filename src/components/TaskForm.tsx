import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import type { TaskInput } from "../types/task";
import { validateTask } from "../utils/validateTask";
import ErrorMessage from "./ErrorMessage";

interface TaskFormProps {
  initialValues: TaskInput;
  submitLabel: string;
  onSubmit: (values: TaskInput) => Promise<void>;
}

type FieldElement = HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;

function TaskForm({ initialValues, submitLabel, onSubmit }: TaskFormProps) {
  const [values, setValues] = useState<TaskInput>(initialValues);
  // "touched" remembers which fields the user has visited,
  // so we don't show errors before they have typed anything
  const [touched, setTouched] = useState<Partial<Record<keyof TaskInput, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateTask(values);
  const isValid = Object.keys(errors).length === 0;

  function handleChange(e: ChangeEvent<FieldElement>) {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleBlur(e: FocusEvent<FieldElement>) {
    const { name } = e.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); // stop the browser reloading the page
    if (!isValid) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await onSubmit({ ...values, title: values.title.trim() });
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not save the task");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          value={values.title}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.title && errors.title ? true : undefined}
          aria-describedby={touched.title && errors.title ? "title-error" : undefined}
        />
        {touched.title && errors.title && (
          <p id="title-error" role="alert">{errors.title}</p>
        )}
      </div>

      <div>
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={values.description}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.description && errors.description ? true : undefined}
          aria-describedby={touched.description && errors.description ? "description-error" : undefined}
        />
        {touched.description && errors.description && (
          <p id="description-error" role="alert">{errors.description}</p>
        )}
      </div>

      <div>
        <label htmlFor="status">Status</label>
        <select id="status" name="status" value={values.status} onChange={handleChange}>
          <option value="todo">To do</option>
          <option value="in-progress">In progress</option>
          <option value="done">Done</option>
        </select>
      </div>

      <div>
        <label htmlFor="priority">Priority</label>
        <select id="priority" name="priority" value={values.priority} onChange={handleChange}>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <label htmlFor="dueDate">Due date</label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={values.dueDate}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={touched.dueDate && errors.dueDate ? true : undefined}
          aria-describedby={touched.dueDate && errors.dueDate ? "dueDate-error" : undefined}
        />
        {touched.dueDate && errors.dueDate && (
          <p id="dueDate-error" role="alert">{errors.dueDate}</p>
        )}
      </div>

      {submitError && <ErrorMessage message={submitError} />}

      <button type="submit" disabled={!isValid || submitting}>
        {submitting ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default TaskForm;