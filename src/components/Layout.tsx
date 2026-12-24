import { useRef } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

function Layout() {
  const session = useAuthStore((state) => state.session);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();
  const mainRef = useRef<HTMLElement>(null);

  function handleLogout() {
    logout(); // clears the token from the store and from storage
    navigate("/login"); // then send the user to the login page
  }

  return (
    <>
      {/* Lets keyboard users jump past the navigation. A button is used
          instead of an anchor because anchors clash with HashRouter. */}
      <button
        type="button"
        className="skip-link"
        onClick={() => mainRef.current?.focus()}
      >
        Skip to main content
      </button>

      <header>
        <nav aria-label="Main navigation">
          {session ? (
            <>
              <NavLink to="/">My Tasks</NavLink>
              <NavLink to="/tasks/new">Add task</NavLink>
              <span>Signed in as {session.username}</span>
              <button type="button" onClick={handleLogout}>
                Log out
              </button>
            </>
          ) : (
            <NavLink to="/login">Log in</NavLink>
          )}
        </nav>
      </header>

      {/* Outlet is the hole where the current page appears */}
      <main ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;