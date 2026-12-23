import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import TasksPage from "./pages/TasksPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import AddTaskPage from "./pages/AddTaskPage";
import EditTaskPage from "./pages/EditTaskPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    // HashRouter keeps routes working on GitHub Pages (addresses look like /#/tasks/3)
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          {/* Public route */}
          <Route path="/login" element={<LoginPage />} />

          {/* Protected routes: only reachable when logged in */}
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<TasksPage />} />
            <Route path="/tasks/new" element={<AddTaskPage />} />
            <Route path="/tasks/:id" element={<TaskDetailPage />} />
            <Route path="/tasks/:id/edit" element={<EditTaskPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;