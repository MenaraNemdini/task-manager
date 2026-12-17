import {useEffect, useState} from "react";
import {Link, useParams} from "react-router-dom";
import type {Task} from "../types/task";
import { getTaskById } from "../services/taskService";
import Spinner from "../components/Spinner";
import ErrorMessage from "../components/ErrorMessage";

function TaskDetailPage(){
    const {id} = useParams(); //read the id from the address
    const [task, setTask] = useState <Task | null>  (null);
    const [loading, setLoading]= useState(true);
    const[error, setError] = useState<string | null>(null);

    useEffect(()=>{
        getTaskById(Number(id)) //the address gives text,so convert it to a number
        .then((data)=> setTask(data))
        .catch ((err)=>{
            setError(err instanceof Error ? err.message: "Something went wrong");
        })
        .finally (()=> setLoading(false));
    },  [id]);

    if(loading) return <Spinner label ="Loading Task..." />;
    if(error) return <ErrorMessage message={error} />;
    if (!task) return null;

    return (
        <section>
            <h1>{task.title}</h1>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>
            <p>Priority: {task.priority}</p>
            <p>Due: {task.dueDate}</p>
            <Link to={`/tasks/${task.id}/edit`}>Edit task</Link>{" "}
            <Link to="/">Back to tasks</Link>
        </section>
    );
}

export default TaskDetailPage;