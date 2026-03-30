import { useEffect,useState } from "react";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

export default function Dashboard(){

 const [tasks,setTasks] = useState([]);

 const fetchTasks = async()=>{

  const res = await api.get("/tasks");

  setTasks(res.data);
 };

 useEffect(()=>{

  fetchTasks();

 },[]);

 return(

  <div className="p-6 bg-gray-100 min-h-screen">

   <h1 className="text-2xl mb-4">
    Dashboard
   </h1>

   <TaskForm refresh={fetchTasks} />

   <TaskList
    tasks={tasks}
    refresh={fetchTasks}
   />

  </div>
 );
}