"use client";

import { ClipboardList, User, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TechnicianLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (pathname === '/tech/login') {
    return <>{children}</>;
  }

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 pb-16">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-primary text-primary-foreground h-14 flex items-center justify-between px-4 shadow-sm">
        <div className="font-bold tracking-tight text-lg">Fix<span className="text-secondary">Seva</span> Tech</div>
        <Link href="/tech/login" className="text-primary-foreground/80 hover:text-white">
          <LogOut className="w-5 h-5" />
        </Link>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-4">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around items-center h-16 px-6 z-50">
        <Link href="/tech/jobs" className={`flex flex-col items-center gap-1 ${pathname.startsWith("/tech/jobs") ? "text-primary" : "text-gray-400"}`}>
          <ClipboardList className="w-6 h-6" />
          <span className="text-xs font-medium">My Jobs</span>
        </Link>
        <Link href="/tech/profile" className={`flex flex-col items-center gap-1 ${pathname.startsWith("/tech/profile") ? "text-primary" : "text-gray-400"}`}>
          <User className="w-6 h-6" />
          <span className="text-xs font-medium">Profile</span>
        </Link>
      </nav>
    </div>
  );
}
