import { useForm } from "react-hook-form";
import api from "../api/axios";

export default function TaskForm({refresh}){

 const {register,handleSubmit,reset} = useForm();

 const onSubmit = async(data)=>{

  await api.post("/tasks",data);

  reset();

  refresh();
 };

 return(

  <form
   onSubmit={handleSubmit(onSubmit)}
   className="bg-white p-4 rounded shadow mb-4"
  >

   <input
    placeholder="title"
    {...register("title")}
    className="border p-2 w-full mb-2"
   />

   <textarea
    placeholder="description"
    {...register("description")}
    className="border p-2 w-full mb-2"
   />

   <select
    {...register("priority")}
    className="border p-2 w-full mb-2"
   >
    <option value="low">low</option>
    <option value="med">med</option>
    <option value="high">high</option>
   </select>

   <input
    type="date"
    {...register("due_date")}
    className="border p-2 w-full mb-2"
   />

   <button className="bg-green-500 text-white p-2 w-full">
    Add Task
   </button>

  </form>
 );
}