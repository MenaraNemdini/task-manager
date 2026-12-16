import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import TasksPage from "./pages/TasksPage";
import TaskDetailPage from "./pages/TaskDetailPage";
import NotFoundPage from "./pages/NotFoundPage";


function App(){
  return (
    //HashRouter keeps routes working on Github pages(addresses look like /#/tasks/3)
    <HashRouter>
      <Routes>
        <Route element = {<Layout />}>
        <Route path= "/" element={<TasksPage />}/>
        <Route path= "/tasks/:id" element = {<TaskDetailPage />}/>
        <Route path = "*" element ={<NotFoundPage />}/>
         </Route>
      </Routes>
    </HashRouter>
  );
}

export default App;