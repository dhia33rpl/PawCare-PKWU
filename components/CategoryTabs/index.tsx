"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function CategoryTabs() {
  const pathname = usePathname();

  const categories = [
    { name: "Semua", path: "/marketplace" },
    { name: "Makanan", path: "/marketplace/makanan" },
    { name: "Suplemen", path: "/marketplace/suplemen" },
    { name: "Grooming", path: "/marketplace/grooming" },
    { name: "Aksesoris", path: "/marketplace/aksesoris" },
  ];

  return (
    <div className="flex gap-3 mb-6 flex-wrap">
      {categories.map((cat, i) => {
        const active = pathname === cat.path;

        return (
          <Link key={i} href={cat.path}>
            <button
              className={`px-4 py-1.5 rounded-full text-sm border transition ${
                active
                  ? "bg-[#00B451] text-white border-[#00B451]"
                  : "bg-white text-gray-600 hover:bg-[#00B451] hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          </Link>
        );
      })}
    </div>
  );
}