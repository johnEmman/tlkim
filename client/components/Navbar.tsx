"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const mainNav = [
    { name: "Announcements", href: "/promotor/announcement" },
    { name: "Task", href: "/promotor/task/attendance" },
    { name: "History", href: "/promotor/history" },
    // { name: "Weekly Task", href: "/promotor/weekly-task" },
  ];

  const subNav = [
    { name: "Attendance", href: "/promotor/task/attendance" },
    { name: "Sales Entry", href: "/promotor/task/sales_entry" },
    // { name: "Daily Inventory", href: "/promotor/daily-task/daily-inventory" },
    { name: "OED", href: "/promotor/task/oed" },
  ];

  const isMainActive = (href: string) => {
    if (href === "/promotor/task/attendance") {
      return pathname.startsWith("/promotor/task");
    }
    return pathname === href;
  };

  const isSubActive = (href: string) => pathname === href;
  const isDailyTask = pathname.startsWith("/promotor/task");

  return (
    <div className="bg-white">
      {/* MAIN NAV */}
      <nav className="border-b">
        <div className="flex items-center justify-between px-6 py-4 text-sm">
          <span className="font-bold text-black">TLKIM</span>

          {/* Desktop Nav */}
          <div className="hidden   md:flex gap-6">
            {mainNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={
                  isMainActive(item.href)
                    ? "text-black font-semibold border-b-2 border-black pb-1"
                    : "text-gray-500 hover:text-black"
                }
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="md:hidden  flex flex-col gap-3 px-6 pb-4">
            {mainNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className={
                  isMainActive(item.href)
                    ? "text-black font-semibold"
                    : "text-gray-500"
                }
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* SUB NAV */}
      {isDailyTask && (
        <nav className="border-b">
          <div className="flex  gap-6 px-6 py-3 text-sm overflow-x-auto">
            {subNav.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={
                  isSubActive(item.href)
                    ? "text-black font-semibold border-b-2 border-black pb-1 whitespace-nowrap"
                    : "text-gray-500 hover:text-black whitespace-nowrap"
                }
              >
                {item.name}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}
