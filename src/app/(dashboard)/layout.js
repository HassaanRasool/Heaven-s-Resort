"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Calendar, User, Settings, LogOut, Hotel } from "lucide-react";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname.includes("/admin");

  const links = isAdmin
    ? [
        { href: "/admin", label: "Overview", icon: LayoutDashboard },
        { href: "/admin/rooms", label: "Manage Rooms", icon: Hotel },
        { href: "/admin/bookings", label: "Bookings", icon: Calendar },
        { href: "/admin/settings", label: "Settings", icon: Settings },
      ]
    : [
        { href: "/dashboard", label: "My Bookings", icon: Calendar },
        { href: "/dashboard/profile", label: "Profile", icon: User },
      ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row pt-20">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-100 flex-shrink-0">
        <div className="p-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">
            {isAdmin ? "Admin Console" : "Guest Portal"}
          </h2>
          <nav className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                    isActive
                      ? "bg-gold-50 text-gold-700"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  )}
                >
                  <Icon className={cn("w-5 h-5 mr-3", isActive ? "text-gold-600" : "text-gray-400")} />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="p-6 border-t border-gray-100 mt-auto">
          <button className="flex items-center px-4 py-3 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50 w-full transition-colors">
            <LogOut className="w-5 h-5 mr-3" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10">
        <div className="max-w-5xl mx-auto">
            {children}
        </div>
      </main>
    </div>
  );
}
