import { prisma } from "@/lib/prisma";
import { AddServiceButton, ServiceControls } from "./client";

export default async function AdminServicesPage() {
  const services = await prisma.service.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Services Hub</h1>
        <AddServiceButton />
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map(service => (
          <div key={service.id} className="bg-white rounded-2xl border shadow-sm p-5 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${service.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {service.isActive ? 'Active' : 'Inactive'}
              </span>
              <span className="font-bold text-gray-400 text-sm border px-2 py-1 rounded-lg bg-gray-50">{service.category}</span>
            </div>
            <h3 className="font-bold text-xl mb-1">{service.name}</h3>
            <p className="text-primary font-bold text-lg mb-3">₹{service.price}</p>
            <p className="text-muted-foreground text-sm line-clamp-2 mb-6 h-10">
              {service.description}
            </p>
            
            <ServiceControls service={service} />
          </div>
        ))}
      </div>
    </div>
  );
}
