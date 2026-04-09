import { prisma } from "@/lib/prisma";
import { Search, Filter } from "lucide-react";
import { StatusManager, TechnicianAssigner } from "./client";

export default async function AdminBookingsPage() {
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    include: { service: true, technician: true }
  });

  const technicians = await prisma.user.findMany({
    where: { role: "TECHNICIAN", isActive: true },
    select: { id: true, name: true }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Bookings Management</h1>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <div className="p-4 border-b flex gap-4 bg-gray-50/50">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search by customer name or phone..." 
              className="w-full pl-9 pr-4 py-2 border rounded-lg text-sm bg-white"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border rounded-lg bg-white text-sm font-medium hover:bg-gray-50">
            <Filter className="w-4 h-4" /> Filter
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">ID / Customer</th>
                <th className="px-6 py-4 font-medium">Service</th>
                <th className="px-6 py-4 font-medium">Date & Time</th>
                <th className="px-6 py-4 font-medium">Technician</th>
                <th className="px-6 py-4 font-medium">Status & Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-bold text-gray-900">{b.customerName}</div>
                    <div className="text-muted-foreground">{b.phone}</div>
                    <div className="text-xs text-gray-400 mt-1">ID: {b.id.substring(0,8)}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium text-primary">{b.service.name}</div>
                    <div className="text-muted-foreground text-xs mt-1">₹{b.finalPrice || b.service.price}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="font-medium">{b.date}</div>
                    <div className="text-muted-foreground">{b.timeSlot}</div>
                  </td>
                  <td className="px-6 py-4 w-48">
                    <TechnicianAssigner booking={b} technicians={technicians} />
                  </td>
                  <td className="px-6 py-4 w-40">
                    <StatusManager booking={b} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
