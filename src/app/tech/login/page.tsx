"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Wrench } from "lucide-react";

export default function TechLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("tech1@fixseva.com");
  const [password, setPassword] = useState("123456");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role: "TECHNICIAN" }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Login failed");

      router.push(data.redirectUrl);
      router.refresh();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-2xl shadow-sm border text-center">
        <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6">
          <Wrench className="w-7 h-7" />
        </div>
        
        <h1 className="text-2xl font-bold mb-2">Technician Login</h1>
        <p className="text-muted-foreground mb-8 text-sm">Access your daily schedule and jobs.</p>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm mb-4">{error}</div>}

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="text-left space-y-1">
            <label className="text-sm font-medium">Registered Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
              required 
            />
          </div>
          <div className="text-left space-y-1">
            <label className="text-sm font-medium">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm"
              required 
            />
          </div>
          
          <button 
            disabled={loading}
            type="submit" 
            className="w-full mt-4 bg-primary text-secondary font-bold py-4 rounded-xl hover:opacity-90 transition-opacity disabled:opacity-50 text-lg shadow-sm"
          >
            {loading ? "Verifying..." : "Login to Workspace"}
          </button>
        </form>
      </div>
    </div>
  );
}
