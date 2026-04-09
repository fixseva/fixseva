"use client";

import { useState } from "react";
import { toggleServiceStatus } from "./actions";
import { Plus, X } from "lucide-react";
import { upsertService } from "./actions";

export function ServiceControls({ service }: { service: any }) {
  const [loading, setLoading] = useState(false);

  async function handleToggle() {
    setLoading(true);
    await toggleServiceStatus(service.id, service.isActive);
    setLoading(false);
  }

  return (
    <div className="flex gap-2 mt-4">
      <button 
        onClick={() => alert('Editing functionality requires full ServiceModal setup')} 
        className="flex-1 border border-input rounded-xl py-2 text-sm font-medium hover:bg-gray-50"
      >
        Edit
      </button>
      <button 
        disabled={loading}
        onClick={handleToggle}
        className={`flex-1 rounded-xl py-2 text-sm font-bold disabled:opacity-50 ${service.isActive ? 'text-red-600 bg-red-50 hover:bg-red-100' : 'text-green-600 bg-green-50 hover:bg-green-100'}`}
      >
        {loading ? 'Wait...' : (service.isActive ? 'Deactivate' : 'Activate')}
      </button>
    </div>
  );
}

export function AddServiceButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    await upsertService(formData);
    setIsOpen(false);
    setLoading(false);
  }

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="bg-primary text-primary-foreground px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:opacity-90"
      >
        <Plus className="w-4 h-4" /> Add Service
      </button>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">New Service</h2>
              <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-gray-100 rounded-full"><X className="w-5 h-5"/></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Service Name</label>
                <input required name="name" className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium">Category</label>
                  <input required name="category" placeholder="e.g. AC, RO" className="w-full border rounded-lg px-3 py-2 mt-1" />
                </div>
                <div>
                  <label className="text-sm font-medium">Base Price (₹)</label>
                  <input required type="number" name="price" className="w-full border rounded-lg px-3 py-2 mt-1" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium">Description</label>
                <textarea required name="description" rows={3} className="w-full border rounded-lg px-3 py-2 mt-1"></textarea>
              </div>
              <div>
                <label className="text-sm font-medium text-muted-foreground">Image URL (Optional)</label>
                <input name="imageUrl" type="url" className="w-full border rounded-lg px-3 py-2 mt-1" />
              </div>
              <button disabled={loading} type="submit" className="w-full bg-primary text-white py-3 rounded-xl font-bold mt-4 hover:opacity-90">
                {loading ? 'Saving...' : 'Save Service'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
