"use client";

import { useState } from "react";
import { login } from "@/lib/mockApi";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [role, setRole] = useState("");
  const router = useRouter();

  const handleLogin = async () => {
    const user = await login(username);

    if (!user) {
      alert("User not found");
      return;
    }

    // role mismatch check (ตามโจทย์)
    if (user.role !== role) {
      alert(`Role ไม่ถูกต้อง!\nเลือก: ${role}\nจริง: ${user.role}`);
      return;
    }

    localStorage.setItem("user", JSON.stringify(user));

    if (user.role === "Admin") {
      router.push("/admin");
    } else {
      router.push("/employee");
    }
  };

  return (
    <div className="container">
      <div className="card">

        <h1>Login</h1>

        <select onChange={(e) => setRole(e.target.value)}>
          <option value="">Select Role</option>
          <option value="Admin">Admin</option>
          <option value="Employee">Employee</option>
        </select>

        <select onChange={(e) => setUsername(e.target.value)}>
          <option value="">Select User</option>
          <option value="admin">admin</option>
          <option value="emp1">emp1</option>
          <option value="emp2">emp2</option>
        </select>

        <button onClick={handleLogin}>Login</button>
      </div>

      <style jsx>{`
        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #f3f4f6;
          color: #000000;
        }

        .card {
          width: 320px;
          padding: 20px;
          background: white;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          box-shadow: 0 5px 20px rgba(0,0,0,0.1);
          color: #000000;
        }

        input, select {
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ccc;
        }

        button {
          padding: 10px;
          background: #4f46e5;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}