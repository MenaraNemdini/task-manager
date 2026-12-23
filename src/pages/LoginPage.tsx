import { useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import { Navigate, useLocation } from "react-router-dom";
import type { LoginValues } from "../types/auth";
import { useAuthStore } from "../store/authStore";
import { validateLogin } from "../utils/validateLogin";
import ErrorMessage from "../components/ErrorMessage";

function LoginPage() {
  const session = useAuthStore((state) => state.session);
  const login = useAuthStore((state) => state.login);
  const location = useLocation();

  const [values, setValues] = useState<LoginValues>({ username: "", password: "" });
  const [touched, setTouched] = useState<Partial<Record<keyof LoginValues, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const errors = validateLogin(values);
  const isValid = Object.keys(errors).length === 0;

  // If a protected page sent us here, go back to it after logging in
  const from = (location.state as { from?: string } | null)?.from ?? "/";

  // Already logged in (or just logged in): leave the login page
  if (session) {
    return <Navigate to={from} replace />;
  }

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleBlur(e: FocusEvent<HTMLInputElement>) {
    const { name } = e.target;
    setTouched((current) => ({ ...current, [name]: true }));
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!isValid) return;

    setSubmitting(true);
    setSubmitError(null);
    try {
      await login(values.username.trim(), values.password);
      // On success the store updates, and the check above redirects us
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Could not log in");
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h1>Log in</h1>
      <p>
        Demo login (not a real account): username <strong>demo</strong>,
        password <strong>demo1234</strong>
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            value={values.username}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.username && errors.username ? true : undefined}
            aria-describedby={touched.username && errors.username ? "username-error" : undefined}
          />
          {touched.username && errors.username && (
            <p id="username-error" role="alert">{errors.username}</p>
          )}
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={values.password}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={touched.password && errors.password ? true : undefined}
            aria-describedby={touched.password && errors.password ? "password-error" : undefined}
          />
          {touched.password && errors.password && (
            <p id="password-error" role="alert">{errors.password}</p>
          )}
        </div>

        {submitError && <ErrorMessage message={submitError} />}

        <button type="submit" disabled={!isValid || submitting}>
          {submitting ? "Logging in..." : "Log in"}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;