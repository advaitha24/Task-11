import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function EmployeeList() {
  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    fetch("http://localhost:4000/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await fetch(`http://localhost:4000/employees/${id}`, {
        method: "DELETE",
      });
      setEmployees(employees.filter((emp) => emp.id !== id));
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between my-3">
        <h2>Employees</h2>
        <Link to="/add" className="btn btn-primary">Add Employee</Link>
      </div>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.employeeId}</td>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>
                <Link to={`/edit/${emp.id}`} className="btn btn-warning btn-sm me-2">
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(emp.id)}
                  className="btn btn-danger btn-sm"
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

export default EmployeeList;
