import { prisma } from "@/lib/prisma";
import { BookOpen, DollarSign, Users, Wrench } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboard() {
  const [totalBookings, pendingBookings, completedBookings, totalTechnicians, totalServices] = await Promise.all([
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "Pending" } }),
    prisma.booking.count({ where: { status: "Completed" } }),
    prisma.user.count({ where: { role: "TECHNICIAN" } }),
    prisma.service.count()
  ]);

  const recentBookings = await prisma.booking.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { service: true }
  });

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground/60 font-medium">Total Bookings</h3>
            <BookOpen className="w-5 h-5 text-primary" />
          </div>
          <span className="text-3xl font-bold">{totalBookings}</span>
          <span className="text-sm text-yellow-600 mt-2">{pendingBookings} Pending</span>
        </div>
        
        <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground/60 font-medium">Completed Jobs</h3>
            <DollarSign className="w-5 h-5 text-green-600" />
          </div>
          <span className="text-3xl font-bold">{completedBookings}</span>
        </div>

        <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground/60 font-medium">Technicians</h3>
            <Users className="w-5 h-5 text-blue-600" />
          </div>
          <span className="text-3xl font-bold">{totalTechnicians}</span>
        </div>

        <div className="bg-white p-6 rounded-2xl border shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-foreground/60 font-medium">Active Services</h3>
            <Wrench className="w-5 h-5 text-orange-600" />
          </div>
          <span className="text-3xl font-bold">{totalServices}</span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border shadow-sm mt-8 overflow-hidden">
        <div className="p-6 border-b flex justify-between items-center">
          <h2 className="text-lg font-bold">Recent Bookings</h2>
          <Link href="/admin/bookings" className="text-sm text-primary font-medium hover:underline">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 border-b text-gray-600">
              <tr>
                <th className="px-6 py-4 font-medium">Customer</th>
                <th className="px-6 py-4 font-medium">Service</th>
                <th className="px-6 py-4 font-medium">Date & Time</th>
                <th className="px-6 py-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {recentBookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div className="font-medium">{b.customerName}</div>
                    <div className="text-muted-foreground">{b.phone}</div>
                  </td>
                  <td className="px-6 py-4">{b.service.name}</td>
                  <td className="px-6 py-4">
                    {b.date} <br/>
                    <span className="text-muted-foreground text-xs">{b.timeSlot}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      {b.status}
                    </span>
                  </td>
                </tr>
              ))}
              {recentBookings.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-muted-foreground">No recent bookings.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
