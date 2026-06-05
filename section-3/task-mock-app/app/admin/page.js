"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTasks, createTask, getUsers } from "@/lib/mockApi";

export default function AdminPage() {
  const [tasks, setTasks] = useState([]);
  const [users, setUsers] = useState([]);

  const [title, setTitle] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
      alert("Please login");
      router.push("/login");
      return;
    }

    if (user.role !== "Admin") {
      alert("Admin only");
      router.push("/login");
      return;
    }

    load();
    loadUsers();
  }, []);

  const load = async () => {
    const data = await getTasks();
    setTasks([...data]);
  };

  const loadUsers = async () => {
    const data = await getUsers();
    setUsers(data.filter(u => u.role === "Employee"));
  };

  const handleCreate = async () => {
    if (!title || !assignedTo) {
      alert("กรอกข้อมูลให้ครบ");
      return;
    }

    await createTask({
      title,
      assignedTo,
      status: "To Do"
    });

    setTitle("");
    setAssignedTo("");

    load();
  };

  return (
    <div className="container">
      <div className="card">

        <h1>Admin Dashboard</h1>

        {/* FORM */}
        <div className="form">
          <input
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            value={assignedTo}
            onChange={(e) => setAssignedTo(e.target.value)}
          >
            <option value="">Select Employee</option>

            {users.map(u => (
              <option key={u.id} value={u.username}>
                {u.username}
              </option>
            ))}
          </select>

          <button onClick={handleCreate}>Create Task</button>
        </div>

        {/* TASK LIST */}
        {tasks.map(t => (
          <div key={t.id} className="task">
            <b>{t.title}</b>
            <p>{t.assignedTo}</p>
            <span>{t.status}</span>
          </div>
        ))}

      </div>

      <style jsx>{`
        .container {
          display: flex;
          justify-content: center;
          padding: 40px;
          background: #f3f4f6;
        }

        .card {
          width: 500px;
          background: white;
          padding: 20px;
          border-radius: 10px;
          color: #000000;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin-bottom: 20px;
          color: #000000;
        }

        input, select {
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 8px;
        }

        button {
          padding: 10px;
          background: #4f46e5;
          color: black;
          border: none;
          border-radius: 8px;
        }

        .task {
          padding: 10px;
          border: 1px solid #eee;
          margin-bottom: 10px;
          border-radius: 8px;
        }
      `}</style>
    </div>
  );
}