import api from "../api/axios";

export default function TaskList({tasks,refresh}){

 const deleteTask = async(id)=>{

  if(confirm("delete task?")){

   await api.delete(`/tasks/${id}`);

   refresh();
  }
 };

 const updateStatus = async(task)=>{

  await api.patch(`/tasks/${task.id}`,{
   status: task.status==="todo"?"done":"todo"
  });

  refresh();
 };

 const badgeColor=(priority)=>{

  if(priority==="high") return "bg-red-500";
  if(priority==="med") return "bg-yellow-500";

  return "bg-green-500";
 };

 return(

  <div>

   {tasks.map(task=>(

    <div
     key={task.id}
     className="bg-white p-4 mb-2 shadow rounded flex justify-between"
    >

     <div>

      <h2>{task.title}</h2>

      <span
       className={`${badgeColor(task.priority)} text-white px-2 py-1 text-xs`}
      >
       {task.priority}
      </span>

      <p>Status: {task.status}</p>

      <p>Due: {task.due_date}</p>

     </div>

     <div>

      <button
       onClick={()=>updateStatus(task)}
       className="bg-blue-500 text-white px-2 mr-2"
      >
       toggle
      </button>

      <button
       onClick={()=>deleteTask(task.id)}
       className="bg-red-500 text-white px-2"
      >
       delete
      </button>

     </div>

    </div>

   ))}

  </div>
 );
}