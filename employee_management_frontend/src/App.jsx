import React, { useState } from "react";
import axios from "axios";

const API = import.meta.env.VITE_API_URL || "http://localhost:8080";

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [salary, setSalary] = useState("");
  const [error, setError] = useState("");

  const loadEmployees = async () => {
    try {
      const res = await axios.get(`${API}/getAllEmps`, {
        withCredentials: true,
      });
      setEmployees(res.data);
    } catch {
      setError("Unable to load employees. Check backend connection.");
    }
  };

  const login = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post(
        `${API}/login`,
        { username, password },
        { withCredentials: true }
      );
      setLoggedIn(true);
      loadEmployees();
    } catch {
      setError("Login failed. Check username and password.");
    }
  };

  const addEmployee = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${API}/addEmployee`,
        { name, department, salary: Number(salary) },
        { withCredentials: true }
      );
      setName("");
      setDepartment("");
      setSalary("");
      loadEmployees();
    } catch {
      setError("Unable to add employee.");
    }
  };

  const deleteEmployee = async (id) => {
    try {
      await axios.delete(`${API}/deleteEmp/${id}`, {
        withCredentials: true,
      });
      loadEmployees();
    } catch {
      setError("Unable to delete employee.");
    }
  };

  if (!loggedIn) {
    return (
      <div className="login-container">
        <form className="login-card" onSubmit={login}>
          <h2>Employee Management</h2>
          <p>Login to continue</p>
          <input
            className="form-control mb-3"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className="form-control mb-3"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button className="btn btn-primary w-100">Login</button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h1>Employee Management System</h1>
      {error && <p className="error">{error}</p>}

      <form className="card p-3 mb-4" onSubmit={addEmployee}>
        <h4>Add Employee</h4>
        <input
          className="form-control mb-2"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />
        <input
          className="form-control mb-2"
          type="number"
          placeholder="Salary"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
          required
        />
        <button className="btn btn-success">Add Employee</button>
      </form>

      <h4>Employee List</h4>
      <button className="btn btn-secondary mb-3" onClick={loadEmployees}>
        Refresh
      </button>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteEmployee(emp.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}