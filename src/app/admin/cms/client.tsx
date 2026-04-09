"use client";

import { useState } from "react";
import { upsertSiteContent } from "./actions";
import { LayoutTemplate, Image as ImageIcon, MessageSquare } from "lucide-react";

export function CMSBlock({ title, description, iconName, colorClass, dataKey, defaultValue }: any) {
  const [val, setVal] = useState(defaultValue || "");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(false);

  async function handleSave() {
    setLoading(true);
    await upsertSiteContent(dataKey, val);
    setLoading(false);
    setEditing(false);
  }

  const Icon = iconName === "LayoutTemplate" ? LayoutTemplate : 
               iconName === "MessageSquare" ? MessageSquare : ImageIcon;

  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm hover:shadow-md transition-shadow">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorClass}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-muted-foreground text-sm mb-4">{description}</p>
      
      {editing ? (
        <div className="space-y-2 mt-4">
          <textarea 
            value={val}
            onChange={(e) => setVal(e.target.value)}
            className="w-full border rounded p-2 text-sm"
            rows={3}
          />
          <div className="flex gap-2">
            <button 
              disabled={loading}
              onClick={handleSave} 
              className="bg-primary text-white text-sm px-4 py-2 rounded font-bold"
            >
              {loading ? "Saving..." : "Save"}
            </button>
            <button 
              onClick={() => setEditing(false)} 
              className="bg-gray-100 text-sm px-4 py-2 rounded font-bold"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-4">
          <div className="bg-gray-50 p-3 rounded-lg text-sm mb-3 border font-mono truncate">{val || "No content set"}</div>
          <button 
            onClick={() => setEditing(true)}
            className={`font-bold text-sm px-4 py-2 rounded-lg ${colorClass.replace('text-', 'bg-').replace('/10', '/20')} text-${colorClass.split(' ')[1]?.replace('text-', '')}`}
          >
            Edit Content
          </button>
        </div>
      )}
    </div>
  );
}
