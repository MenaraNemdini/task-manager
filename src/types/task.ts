export type TaskStatus = "todo" | "in-progress" | "done" ;
export type TaskPriority = "low" |"medium" |"high" ;

export interface Task{
    id:number;
    title:string;
    description:string;
    status:TaskStatus;
    priority:TaskPriority;
    dueDate:string;
}

//A task without its id, used when creating or editing a task
export type TaskInput = Omit <Task, "id">;  //Omit is used for the Add and Edit formd next