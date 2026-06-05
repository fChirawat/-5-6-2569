"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getTasks, updateTaskStatus } from "@/lib/mockApi";

export default function EmployeePage() {
  const [tasks, setTasks] = useState([]);
  const router = useRouter();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!user) {
      alert("Please login");
      router.push("/login");
      return;
    }

    if (user.role !== "Employee") {
      alert("Employee only");
      router.push("/login");
      return;
    }

    load(user.username);
  }, []);

  const load = async (username) => {
    const data = await getTasks();

    // filter เฉพาะ task ของตัวเอง
    const myTasks = data.filter(t => t.assignedTo === username);

    setTasks(myTasks);
  };

  const handleDone = async (id) => {
    await updateTaskStatus(id);

    const user = JSON.parse(localStorage.getItem("user"));
    load(user.username);
  };

  return (
    <div className="container">
      <div className="card">

        <h1>My Tasks</h1>

        {tasks.length === 0 && (
          <p className="empty">No tasks assigned</p>
        )}

        {tasks.map(t => (
          <div key={t.id} className="task">

            <div>
              <b>{t.title}</b>
              <p>Status: {t.status}</p>
            </div>

            {t.status !== "Done" && (
              <button onClick={() => handleDone(t.id)}>
                Done
              </button>
            )}

            {t.status === "Done" && (
              <span className="done">Completed</span>
            )}

          </div>
        ))}

      </div>

      {/* CSS */}
      <style jsx>{`
        .container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #f1f5f9, #e0e7ff);
          font-family: Arial;
        }

        .card {
          width: 420px;
          background: white;
          padding: 25px;
          border-radius: 14px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        h1 {
          text-align: center;
          color: #4f46e5;
        }

        .task {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          border: 1px solid #e5e7eb;
          border-radius: 10px;
          background: #f9fafb;
        }

        b {
          color: #111827;
        }

        p {
          margin: 0;
          font-size: 12px;
          color: #6b7280;
        }

        button {
          padding: 6px 12px;
          border: none;
          border-radius: 8px;
          background: #22c55e;
          color: white;
          cursor: pointer;
          font-size: 12px;
        }

        button:hover {
          background: #16a34a;
        }

        .done {
          padding: 5px 10px;
          border-radius: 20px;
          background: #d1fae5;
          color: #065f46;
          font-size: 12px;
        }

        .empty {
          text-align: center;
          color: #9ca3af;
        }
      `}</style>
    </div>
  );
}