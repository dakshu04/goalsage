"use client";

import {
  LayoutDashboard,
  List,
  BarChart,
  Sparkles,
  CreditCard,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Habits", href: "/habits", icon: List },
    { label: "Stats", href: "/stats", icon: BarChart },
    { label: "AI Coach", href: "/ai", icon: Sparkles },
    { label: "Pricing", href: "/pricing", icon: CreditCard },
    { label: "Account", href: "/account", icon: User },
  ];

  return (
    <aside className="fixed min-h-screen w-64 bg-gray-900 text-gray-200 flex flex-col border-r border-gray-800 p-4">
      <div className="text-2xl font-bold mb-8 text-white">GoalSage 🌱</div>

      <nav className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 p-2 rounded-md text-sm transition 
                ${active ? "bg-green-600 text-black" : "hover:bg-gray-800"}`}
            >
              <Icon size={18} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}