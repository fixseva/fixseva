import { prisma } from "@/lib/prisma";
import { MapPin, phone, Clock, ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function TechJobsPage() {
  // Hardcoded technician ID for now. Ideally this comes from JWT.
  // We'll just fetch all assigned bookings for demo.
  const jobs = await prisma.booking.findMany({
    where: { 
      // technicianId: "...",
      status: { in: ["Assigned", "In Progress"] }
    },
    include: { service: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Today's Jobs</h1>
      
      {jobs.length === 0 ? (
        <div className="bg-white p-8 rounded-2xl border text-center">
          <p className="text-muted-foreground">No jobs assigned right now.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {jobs.map(job => (
            <Link key={job.id} href={`/tech/jobs/${job.id}`} className="block bg-white p-4 rounded-2xl border shadow-sm active:scale-[0.98] transition-transform">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{job.service.name}</h3>
                <span className={`px-2 py-1 rounded text-xs font-bold ${job.status === 'In Progress' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'}`}>
                  {job.status}
                </span>
              </div>
              <div className="text-sm space-y-1.5 text-gray-600 mb-3">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> {job.timeSlot}
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 text-primary shrink-0" />
                  <span className="line-clamp-2">{job.address}</span>
                </div>
              </div>
              <div className="border-t pt-3 flex justify-between items-center text-sm font-medium">
                <span className="text-gray-900">{job.customerName}</span>
                <div className="flex items-center text-primary">
                  View Details <ChevronRight className="w-4 h-4 ml-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
