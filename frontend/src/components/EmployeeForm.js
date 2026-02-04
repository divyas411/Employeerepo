import { useState } from "react";
import { addEmployee } from "../api/employeeApi";
 
export default function EmployeeForm({ refresh }) {
  const [form, setForm] = useState({ name:"", email:"", department:"" });
 
  const submit = async (e) => {
    e.preventDefault();
    await addEmployee(form);
    refresh();
  };
 
  return (
    <form onSubmit={submit}>
      <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
      <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
      <input placeholder="Department" onChange={e=>setForm({...form,department:e.target.value})}/>
      <button>Add</button>
    </form>
  );
}
 