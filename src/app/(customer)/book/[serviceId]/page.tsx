import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function BookServicePage({
  params,
}: {
  params: Promise<{ serviceId: string }>;
}) {
  const { serviceId } = await params;
  const service = await prisma.service.findUnique({
    where: { id: serviceId },
  });

  if (!service) {
    return (
      <div className="container mx-auto p-4 text-center mt-20">
        <p className="text-xl">Service not found.</p>
        <Link href="/" className="mt-4 text-primary hover:underline block">
          Return Home
        </Link>
      </div>
    );
  }

  // Server Action for handling form submission
  async function bookAction(formData: FormData) {
    "use server";
    
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;
    const address = formData.get("address") as string;
    const date = formData.get("date") as string;
    const timeSlot = formData.get("timeSlot") as string;

    // 1. Create booking in Database
    const booking = await prisma.booking.create({
      data: {
        customerName: name,
        phone,
        address,
        date,
        timeSlot,
        serviceId: service!.id,
      },
    });

    // 2. Generate WhatsApp payload
    const text = `Hello FixSeva, I booked a service:\nName: ${name}\nService: ${service?.name}\nDate: ${date}\nTime: ${timeSlot}\nAddress: ${address}\nBooking ID: ${booking.id}`;
    
    // 3. Redirect to WhatsApp
    const waUrl = `https://wa.me/917800858033?text=${encodeURIComponent(text)}`;
    redirect(waUrl);
  }

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="max-w-md mx-auto bg-card rounded-2xl shadow-sm border overflow-hidden mt-6">
        <div className="p-4 border-b bg-gray-50/50 flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-bold text-lg text-foreground mt-0.5">{service.name}</h1>
            <p className="text-primary font-semibold text-sm">₹{service.price}</p>
          </div>
        </div>

        <div className="p-6">
          <form action={bookAction} className="space-y-4">
            <div className="space-y-2">
              <label htmlFor="name" className="text-sm font-medium">Full Name</label>
              <input
                required
                id="name"
                name="name"
                type="text"
                placeholder="John Doe"
                className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="phone" className="text-sm font-medium">WhatsApp Number</label>
              <input
                required
                id="phone"
                name="phone"
                type="tel"
                placeholder="+91 "
                className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label htmlFor="date" className="text-sm font-medium">Date</label>
                <input
                  required
                  id="date"
                  name="date"
                  type="date"
                  className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="timeSlot" className="text-sm font-medium">Time Slot</label>
                <select
                  required
                  id="timeSlot"
                  name="timeSlot"
                  className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
                >
                  <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                  <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="address" className="text-sm font-medium">Full Address</label>
              <textarea
                required
                id="address"
                name="address"
                rows={3}
                placeholder="House No, Society, Landmark, City"
                className="w-full rounded-lg border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-primary text-primary-foreground hover:bg-primary/90 py-3 rounded-xl font-bold transition-all shadow-md active:scale-[0.98]"
            >
              Book Now
            </button>
            <p className="text-xs text-center text-gray-500 mt-2">
              You will be redirected to WhatsApp to confirm your booking.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
