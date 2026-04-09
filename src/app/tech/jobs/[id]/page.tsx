import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { MapPin, phone, Clock, Calendar, ArrowLeft, Navigation } from "lucide-react";
import Link from "next/link";
import { JobControls } from "./client";

export default async function TechJobDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  const job = await prisma.booking.findUnique({
    where: { id: id },
    include: { service: true }
  });

  if (!job) return notFound();

  return (
    <div className="space-y-6 pb-20">
      <Link href="/tech/jobs" className="inline-flex items-center text-primary font-bold">
        <ArrowLeft className="w-5 h-5 mr-1" /> Back to Jobs
      </Link>

      <div className="bg-white p-5 rounded-2xl border shadow-sm">
        <div className="flex justify-between items-start mb-4">
          <h1 className="text-xl font-bold">{job.service.name}</h1>
          <span className={`px-2.5 py-1 rounded text-xs font-bold ${
            job.status === 'Completed' ? 'bg-green-100 text-green-700' : 
            job.status === 'In Progress' ? 'bg-orange-100 text-orange-700' : 'bg-blue-100 text-blue-700'
          }`}>
            {job.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-3 rounded-xl border">
            <span className="text-muted-foreground text-xs block mb-1">Date</span>
            <div className="font-bold flex items-center gap-1.5"><Calendar className="w-4 h-4 text-primary"/> {job.date}</div>
          </div>
          <div className="bg-gray-50 p-3 rounded-xl border">
            <span className="text-muted-foreground text-xs block mb-1">Time</span>
            <div className="font-bold flex items-center gap-1.5"><Clock className="w-4 h-4 text-primary"/> {job.timeSlot}</div>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t">
          <div>
            <span className="text-muted-foreground text-xs font-medium block mb-1">Customer Name</span>
            <p className="font-bold text-gray-900">{job.customerName}</p>
          </div>
          
          <div className="flex justify-between items-center bg-gray-50 p-3 rounded-xl border">
            <div>
              <span className="text-muted-foreground text-xs font-medium block mb-1">phone Number</span>
              <p className="font-bold text-gray-900">{job.phone}</p>
            </div>
            <a href={`tel:${job.phone}`} className="w-10 h-10 bg-green-100 text-green-700 flex items-center justify-center rounded-full hover:bg-green-200">
              <phone className="w-5 h-5" />
            </a>
          </div>

          <div className="bg-gray-50 p-3 rounded-xl border">
            <span className="text-muted-foreground text-xs font-medium block mb-1">Service Address</span>
            <p className="text-gray-900 font-medium leading-relaxed flex items-start gap-2">
              <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              {job.address}
            </p>
            <a href={`https://maps.google.com/?q=${encodeURIComponent(job.address)}`} target="_blank" rel="noreferrer" className="mt-3 flex items-center justify-center gap-2 w-full py-2 bg-white border border-gray-300 rounded-lg text-sm font-bold text-gray-700 hover:bg-gray-50">
              <Navigation className="w-4 h-4" /> Get Directions
            </a>
          </div>

          <div className="pt-4 border-t flex justify-between items-center">
            <span className="font-medium text-gray-500">Collectable Amount</span>
            <span className="text-2xl font-black text-gray-900">₹{job.finalPrice || job.service.price}</span>
          </div>
        </div>
      </div>

      <JobControls booking={job} />
    </div>
  );
}
