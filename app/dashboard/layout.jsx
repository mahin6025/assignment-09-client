"use client";

import DashboardSidebar from "@/app/components/DashboardSidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";

export default function DashboardLayout({ children }) {
  const { data: session } = authClient.useSession();
  const pathname = usePathname();
  const role = session?.user?.role || "customer";

  // মোবাইলের জন্য মেনু আইটেম
  const getMobileMenuItems = () => {
    if (role === "vendor") {
      return [
        { name: "Overview", href: "/dashboard/vendor" },
        { name: "My Menu", href: "/dashboard/vendor/items" },
        { name: "Add Item", href: "/dashboard/vendor/add-item" },
        { name: "Orders", href: "/dashboard/vendor/orders" },
        { name: "Plans", href: "/dashboard/vendor/subscription" },
      ];
    } else if (role === "admin") {
      return [
        { name: "Overview", href: "/dashboard/admin" },
        { name: "Users", href: "/dashboard/admin/users" },
        { name: "Menu", href: "/dashboard/admin/items" },
        { name: "Trans", href: "/dashboard/admin/transactions" },
      ];
    } else {
      return [
        { name: "Overview", href: "/dashboard/customer" },
        { name: "My Orders", href: "/dashboard/customer/orders" },
      ];
    }
  };

  const mobileMenuItems = getMobileMenuItems();

  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      
      {/* 
        ১. ডেস্কটপ সাইডবার কন্টেইনার:
        মোবাইলে hidden থাকবে, ডেস্কটপে (md:) flex হয়ে বামে দেখাবে।
      */}
      <div className="hidden md:flex w-64 flex-shrink-0 h-full border-r border-gray-200 bg-white">
        <DashboardSidebar />
      </div>

      {/* ২. মেইন কন্টেন্ট এরিয়া */}
      <main className="flex-1 h-full overflow-y-auto flex flex-col">
        
        {/* মোবাইল মেনু (শুধুমাত্র মোবাইলে দেখাবে, md:hidden) */}
        <div className="md:hidden bg-white border-b border-gray-200 px-4 py-3 overflow-x-auto whitespace-nowrap sticky top-0 z-40 shadow-sm">
          <div className="flex gap-2">
            {mobileMenuItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  pathname === item.href
                    ? "bg-red-600 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>

        {/* পেজের মূল কন্টেন্ট */}
        <div className="max-w-6xl w-full mx-auto p-4 md:p-8 lg:p-10 flex-1">
          {children}
        </div>
      </main>
      
    </div>
  );
}