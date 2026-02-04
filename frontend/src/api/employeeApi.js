import axios from "axios";
 
const API = "http://127.0.0.1:8000/employees";
 
export const getEmployees = () => axios.get(API);
export const addEmployee = (data) => axios.post(API + "/", data);
export const updateEmployee = (id, data) =>
  axios.put(API + "/" + id, data);
 
export const deleteEmployee = (id) =>
  axios.delete(API + "/" + id);
 