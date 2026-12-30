
"use client";

import { useState } from "react";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        window.location.href = "/admin/dashboard";
      } else {
        setMessage(data.message || "Wrong password");
      }
    } catch {
      setMessage("Server connection failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="admin-login">
      <div className="login-box">
        <h1>ROYAL <span>NIGHTS</span></h1>
        <p>ADMINISTRATOR LOGIN</p>

        <form onSubmit={handleLogin}>
          <label>Admin Password</label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" disabled={loading}>
            {loading ? "Please wait..." : "LOGIN"}
          </button>
        </form>

        {message && <p className="login-error">{message}</p>}

        <a href="/">← Back to Website</a>
      </div>
    </main>
  );
}

