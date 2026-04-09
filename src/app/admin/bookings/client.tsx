"use client";

import { useState } from "react";
import { updateBookingStatus, assignTechnician } from "./actions";

export function StatusManager({ booking }: { booking: any }) {
  const [loading, setLoading] = useState(false);

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setLoading(true);
    await updateBookingStatus(booking.id, e.target.value, booking.paymentStatus);
    setLoading(false);
  }

  async function handlePaymentChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setLoading(true);
    await updateBookingStatus(booking.id, booking.status, e.target.value);
    setLoading(false);
  }

  return (
    <div className="flex flex-col gap-2">
      <select 
        disabled={loading}
        value={booking.status} 
        onChange={handleStatusChange}
        className="text-xs border rounded px-2 py-1 bg-gray-50 disabled:opacity-50"
      >
        <option value="Pending">Pending</option>
        <option value="Assigned">Assigned</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
        <option value="Cancelled">Cancelled</option>
      </select>

      <select 
        disabled={loading}
        value={booking.paymentStatus} 
        onChange={handlePaymentChange}
        className="text-xs border rounded px-2 py-1 bg-gray-50 disabled:opacity-50"
      >
        <option value="Pending">Pay: Pending</option>
        <option value="Paid">Pay: Paid</option>
      </select>
    </div>
  );
}

export function TechnicianAssigner({ booking, technicians }: { booking: any, technicians: any[] }) {
  const [loading, setLoading] = useState(false);

  async function handleAssign(e: React.ChangeEvent<HTMLSelectElement>) {
    const techId = e.target.value;
    if (!techId) return;
    setLoading(true);
    await assignTechnician(booking.id, techId);
    setLoading(false);
  }

  return (
    <select 
      disabled={loading}
      value={booking.technicianId || ""}
      onChange={handleAssign}
      className="text-xs border rounded px-2 py-1 w-full bg-white disabled:opacity-50"
    >
      <option value="">Unassigned</option>
      {technicians.map(t => (
        <option key={t.id} value={t.id}>{t.name}</option>
      ))}
    </select>
  );
}
