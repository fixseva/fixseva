import { prisma } from "@/lib/prisma";
import { Search, MapPin, Calendar, Clock, User, CheckCircle2 } from "lucide-react";

export default async function TrackBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ phone?: string }>;
}) {
  const { phone } = await searchParams;
  let bookings = null;
  
  if (phone) {
    bookings = await prisma.booking.findMany({
      where: { phone: phone },
      include: { service: true, technician: true },
      orderBy: { createdAt: 'desc' }
    });
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl min-h-[70vh]">
      <h1 className="text-3xl font-bold mb-6 text-center">Track Your Booking</h1>
      
      <div className="bg-card shadow-sm border rounded-2xl p-6 mb-8">
        <form className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="tel"
              name="phone"
              defaultValue={phone || ""}
              placeholder="Enter your registered WhatsApp number"
              required
              className="w-full pl-10 pr-4 py-3 rounded-xl border border-input focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shadow-sm"
            />
          </div>
          <button type="submit" className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity">
            Track
          </button>
        </form>
      </div>

      {phone && bookings && bookings.length > 0 && (
        <div className="space-y-6">
          <h2 className="font-semibold text-lg">Found {bookings.length} Booking{bookings.length > 1 ? 's' : ''}</h2>
          {bookings.map(booking => (
            <div key={booking.id} className="bg-white border rounded-2xl p-5 shadow-sm">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{booking.service.name}</h3>
                  <span className="text-sm text-muted-foreground">ID: {booking.id.substring(0,8).toUpperCase()}</span>
                </div>
                <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold border border-blue-100">
                  {booking.status}
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4 text-sm mt-4 bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {booking.date}</div>
                <div className="flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> {booking.timeSlot}</div>
                <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {booking.address}</div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-primary" /> 
                  {booking.technician ? booking.technician.name : "Unassigned"}
                </div>
              </div>
              
              {(booking.finalPrice || booking.paymentStatus === "Paid") && (
                <div className="mt-4 pt-4 border-t flex justify-between items-center">
                  <div className="font-semibold text-gray-700">Final price: ₹{booking.finalPrice || booking.service.price}</div>
                  <div className={`flex items-center gap-1.5 font-bold text-sm ${booking.paymentStatus === 'Paid' ? 'text-green-600' : 'text-orange-500'}`}>
                    {booking.paymentStatus === 'Paid' && <CheckCircle2 className="w-4 h-4" />}
                    {booking.paymentStatus}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {phone && bookings && bookings.length === 0 && (
        <div className="text-center p-8 bg-card border rounded-2xl">
          <p className="text-muted-foreground">No bookings found for {phone}</p>
        </div>
      )}
    </div>
  );
}
