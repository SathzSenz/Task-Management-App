import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";

const schema = z.object({
 email:z.string().email(),
 password:z.string().min(6)
});

export default function Login(){

 const navigate = useNavigate();

 const {
  register,
  handleSubmit,
  formState:{errors,isSubmitting}
 } = useForm({
  resolver:zodResolver(schema)
 });

 const onSubmit = async(data)=>{
  try{

   const res = await api.post("/login",data);

   localStorage.setItem("token",res.data.token);

   navigate("/dashboard");

  }catch(err){
   alert("Invalid login");
  }
 };

 return(

  <div className="flex h-screen items-center justify-center bg-gray-100">

   <form
    onSubmit={handleSubmit(onSubmit)}
    className="bg-white p-6 rounded shadow w-80"
   >

    <h1 className="text-xl mb-4">Login</h1>

    <input
     placeholder="email"
     {...register("email")}
     className="border p-2 w-full mb-2"
    />

    <input
     type="password"
     placeholder="password"
     {...register("password")}
     className="border p-2 w-full mb-4"
    />

    <button
     disabled={isSubmitting}
     className="bg-blue-500 text-white p-2 w-full"
    >
     {isSubmitting?"Loading...":"Login"}
    </button>

   </form>

  </div>
 );
}