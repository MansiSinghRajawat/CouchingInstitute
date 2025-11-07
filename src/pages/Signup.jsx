import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await res.json();
      if (!res.ok) return alert(data.message || "Signup failed");

      // Save token & user and redirect to dashboard
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Network error");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <form onSubmit={submit} className="bg-white p-8 rounded shadow w-80">
        <h2 className="text-2xl font-bold mb-4">Sign Up</h2>

        <input name="username" onChange={change} value={form.username} placeholder="Username" required className="w-full p-2 border mb-3 rounded"/>
        <input name="email" type="email" onChange={change} value={form.email} placeholder="Email" required className="w-full p-2 border mb-3 rounded"/>
        <input name="password" type="password" onChange={change} value={form.password} placeholder="Password" required className="w-full p-2 border mb-3 rounded"/>

        <button type="submit" className="bg-yellow-500 w-full py-2 rounded font-bold">Sign Up</button>
      </form>
    </div>
  );
}
