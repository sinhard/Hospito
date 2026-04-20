"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IoHome,
  IoPeople,
  IoMedkit,
  IoCalendar,
  IoLogOut,
} from "react-icons/io5";

export function Sidebar({ role }: { role: "ADMIN" | "DOCTOR" }) {
  const pathname = usePathname();

  const routes = [
    { name: "Dashboard", path: "/dashboard", icon: IoHome, roles: ["ADMIN", "DOCTOR"] },
    { name: "Patients", path: "/patients", icon: IoPeople, roles: ["ADMIN", "DOCTOR"] },
    { name: "Doctors", path: "/doctors", icon: IoMedkit, roles: ["ADMIN"] },
    { name: "Appointments", path: "/appointments", icon: IoCalendar, roles: ["ADMIN", "DOCTOR"] },
  ];

  const allowedRoutes = routes.filter((route) => route.roles.includes(role));

  return (
    <div className="w-64 bg-slate-900 text-white min-h-screen flex flex-col shadow-xl">
      <div className="p-6">
        <h2 className="text-2xl font-bold tracking-wider text-blue-400">
          HOSPITO
        </h2>
        <p className="text-xs text-slate-400 mt-1">Management System</p>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {allowedRoutes.map((route) => {
          const isActive = pathname.startsWith(route.path);
          return (
            <Link
              key={route.path}
              href={route.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors group ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <route.icon
                className={`w-5 h-5 ${
                  isActive ? "text-white" : "text-slate-400 group-hover:text-white"
                }`}
              />
              <span className="font-medium">{route.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <form action="/api/auth/logout" method="POST">
          <button
            type="submit"
            className="flex items-center space-x-3 px-4 py-3 w-full rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
          >
            <IoLogOut className="w-5 h-5 text-slate-400 group-hover:text-white" />
            <span className="font-medium">Logout</span>
          </button>
        </form>
      </div>
    </div>
  );
}
