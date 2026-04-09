import { ReactNode } from "react";
import { MessageCircle, PhoneCall } from "lucide-react";
import Link from "next/link";

export default function CustomerLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-card">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="font-bold text-2xl text-primary tracking-tight">
            Fix<span className="text-secondary">Seva</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link
              href="/track"
              className="text-sm font-medium hover:text-primary transition-colors"
            >
              Track Booking
            </Link>
            <a
              href="tel:+917800858033"
              className="hidden sm:flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-full font-medium text-sm hover:opacity-90 transition-opacity"
            >
              <PhoneCall className="w-4 h-4" />
              Call Now
            </a>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t bg-card py-6">
        <div className="container mx-auto px-4 text-center text-sm text-foreground/60">
          © {new Date().getFullYear()} FixSeva. All rights reserved.
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/917800858033"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
