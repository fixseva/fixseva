"use client";

import { useState } from "react";
import { UserPlus, X } from "lucide-react";
import { createTechnician, toggleTechnicianStatus } from "./actions";

export function TechStatusButton({ user }: { user: any }) {
  const [loading, setLoading] = useState(false);

  async function handleToggle() {
    setLoading(true);
    await toggleTechnicianStatus(user.id, user.isActive);
    setLoading(false);
  }

  return (
    <button 
      disabled={loading}
      onClick={handleToggle}
      className={`font-medium text-sm hover:underline disabled:opacity-50 ${user.isActive ? 'text-red-600' : 'text-green-600'}`}
    >
      {loading ? 'Wait...' : (user.isActive ? 'Revoke Access' : 'Restore Access')}
    </button>
  );
}

export function AddTechnicianButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.currentTarget);
    const result = await createTechnician(formData);
    if (!result.success) {
      setError(result.error!);
    } else {
      setIsOpen(false);
    }
    setLoading(false);
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90"
      >
        <UserPlus className="w-4 h-4" /> Add Technician
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">New Technician</h2>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5"/></button>
            </div>
            {error && <div className="text-red-600 bg-red-50 p-2 text-sm rounded mb-4">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Full Name</label>
                <input required name="name" className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <input required type="email" name="email" className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <div>
                <label className="text-sm font-medium">Initial Password</label>
                <input required type="text" name="password" minLength={6} className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              
              <button disabled={loading} type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold mt-4 hover:opacity-90">
                {loading ? 'Creating...' : 'Create Account'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
