import { prisma } from "@/lib/prisma";
import { Activity } from "lucide-react";
import { AddTechnicianButton, TechStatusButton } from "./client";

export default async function AdminTechniciansPage() {
  const technicians = await prisma.user.findMany({
    where: { role: "TECHNICIAN" },
    include: {
      bookingsAsTechnician: {
        select: { id: true, status: true }
      }
    },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Technicians</h1>
        <AddTechnicianButton />
      </div>

      <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-gray-50 border-b text-gray-600">
            <tr>
              <th className="px-6 py-4 font-medium">Name</th>
              <th className="px-6 py-4 font-medium">Email / Contact</th>
              <th className="px-6 py-4 font-medium">Status</th>
              <th className="px-6 py-4 font-medium">Workload</th>
              <th className="px-6 py-4 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {technicians.map((tech) => {
              const activeJobs = tech.bookingsAsTechnician.filter(b => b.status === "Assigned" || b.status === "In Progress").length;
              return (
                <tr key={tech.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 font-bold text-gray-900">{tech.name}</td>
                  <td className="px-6 py-4 text-muted-foreground">{tech.email}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${tech.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {tech.isActive ? 'Active' : 'Suspended'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1.5 font-medium">
                      <Activity className={`w-4 h-4 ${activeJobs > 0 ? "text-orange-500" : "text-gray-400"}`} />
                      {activeJobs} Active Jobs
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-primary font-medium hover:underline text-sm mr-4">Edit</button>
                    <TechStatusButton user={tech} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
