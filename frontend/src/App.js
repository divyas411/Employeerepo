import { useEffect, useState } from "react";
import axios from "axios";
 
const API = "http://127.0.0.1:8000/employees";
 
export default function App() {
  const [employees, setEmployees] = useState([]);
  const [editingId, setEditingId] = useState(null);
 
  const [form, setForm] = useState({
    name: "",
    email: "",
    department: "",
  });
 
  // ---------------- LOAD ----------------
  const loadEmployees = async () => {
    const res = await axios.get(API + "/");
    setEmployees(res.data);
  };
 
  useEffect(() => {
    loadEmployees();
  }, []);
 
  // ---------------- CHANGE ----------------
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
 
  // ---------------- ADD / UPDATE ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
 
    if (editingId) {
      await axios.put(`${API}/${editingId}`, form);
      setEditingId(null);
    } else {
      await axios.post(API + "/", form);
    }
 
    setForm({ name: "", email: "", department: "" });
    loadEmployees();
  };
 
  // ---------------- DELETE ----------------
  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    loadEmployees();
  };
 
  // ---------------- EDIT ----------------
  const handleEdit = (emp) => {
    setForm(emp);
    setEditingId(emp.id);
  };
 
  // ---------------- UI ----------------
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.heading}>Employee Management System</h2>
 
        {/* FORM */}
        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            style={styles.input}
          />
 
          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />
 
          <input
            name="department"
            placeholder="Department"
            value={form.department}
            onChange={handleChange}
            style={styles.input}
          />
 
          <button style={styles.addBtn}>
            {editingId ? "Update" : "Add"}
          </button>
        </form>
 
        {/* TABLE */}
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHead}>
              <th>Name</th>
              <th>Email</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>
 
          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} style={styles.row}>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>
                  <button
                    style={styles.editBtn}
                    onClick={() => handleEdit(emp)}
                  >
                    Edit
                  </button>
 
                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
 
/* ---------------- STYLES ---------------- */
 
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#667eea,#764ba2)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
 
  card: {
    background: "white",
    padding: 30,
    borderRadius: 12,
    width: "90%",
    maxWidth: 900,
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
  },
 
  heading: {
    textAlign: "center",
    color: "#333",
    marginBottom: 20,
  },
 
  form: {
    display: "flex",
    gap: 10,
    marginBottom: 20,
  },
 
  input: {
    padding: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
    flex: 1,
  },
 
  addBtn: {
    background: "#4CAF50",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: 6,
    cursor: "pointer",
  },
 
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
 
  tableHead: {
    background: "#4CAF50",
    color: "white",
  },
 
  row: {
    borderBottom: "1px solid #ddd",
  },
 
  editBtn: {
    background: "#2196F3",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: 5,
    marginRight: 6,
    cursor: "pointer",
  },
 
  deleteBtn: {
    background: "#f44336",
    color: "white",
    border: "none",
    padding: "5px 10px",
    borderRadius: 5,
    cursor: "pointer",
  },
};
 