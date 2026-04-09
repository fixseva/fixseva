import Link from "next/link";
import { Star, ShieldCheck, Clock, CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function CustomerLandingPage() {
  // Try to fetch services, if none, fallback to empty array (will add seed data later)
  const services = await prisma.service.findMany({
    where: { isActive: true },
    take: 6,
  });

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-16 px-4 md:py-24">
        <div className="container mx-auto max-w-4xl text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Expert Home Services, <br className="hidden md:block" />
            <span className="text-secondary">Delivered to Your Doorstep</span>
          </h1>
          <p className="text-lg md:text-xl opacity-90 max-w-2xl mx-auto">
            Book professional, vetted technicians for AC repair, plumbing, electrical work, and more in just 60 seconds.
          </p>
          <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="#services"
              className="bg-secondary text-secondary-foreground font-bold px-8 py-3 rounded-full hover:bg-secondary/90 transition-colors text-lg"
            >
              Book a Service
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-medium opacity-80">
            <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5" /> Verified Professionals</div>
            <div className="flex items-center gap-2"><Clock className="w-5 h-5" /> On-Time Service</div>
            <div className="flex items-center gap-2"><Star className="w-5 h-5" /> 4.8/5 Average Rating</div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="services" className="py-16 px-4 bg-background">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
          {services.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {services.map((service) => (
                <Link
                  key={service.id}
                  href={`/book/${service.id}`}
                  className="group bg-card rounded-2xl p-4 shadow-sm border hover:shadow-md transition-all flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-semibold">{service.name}</h3>
                  <p className="text-sm text-foreground/60 mt-1">From ₹{service.price}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center p-12 bg-white rounded-2xl border shadow-sm">
              <p className="text-foreground/60">No services available right now. Please check back later.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
