"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function DashboardSidebar() {
  const pathname = usePathname();

  // URL থেকে রোল বের করা
  const isVendor = pathname.includes("/dashboard/vendor");
  const isAdmin = pathname.includes("/dashboard/admin");

  const getMenuItems = () => {
    if (isVendor) {
      return [
        { name: "Overview", href: "/dashboard/vendor" },
        { name: "My Menu Items", href: "/dashboard/vendor/items" },
        { name: "Add Menu Items", href: "/dashboard/vendor/add-item" },
        { name: "Customer Orders", href: "/dashboard/vendor/orders" },
        { name: "Subscription", href: "/dashboard/vendor/subscription" },
      ];
    } else if (isAdmin) {
      return [
        { name: "Overview", href: "/dashboard/admin" },
        { name: "Manage Users", href: "/dashboard/admin/users" },
        { name: "Manage Menu Items", href: "/dashboard/admin/items" },
        { name: "Transactions", href: "/dashboard/admin/transactions" },
      ];
    } else {
      return [
        { name: "Overview", href: "/dashboard/customer" },
        { name: "My Orders", href: "/dashboard/customer/orders" },
      ];
    }
  };

  const menuItems = getMenuItems();

  return (
    <aside className="w-full h-full bg-white flex flex-col justify-between">
      
      {/* উপরের স্ক্রলেবল অংশ */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Menu Items */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                  isActive
                    ? "bg-red-50 text-red-600"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Fixed Bottom Section (Settings & Signout) */}
      <div className="p-6 border-t border-gray-100 bg-white flex-shrink-0">
        <Link
          href="/profile/edit"
          className="block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition mb-1"
        >
          Profile Settings
        </Link>
        {/* Sign Out বাটন - এখানে useRouter এবং authClient.signOut কল করা যাবে, কিন্তু সেটা পেজের ভেতরে করতে হবে */}
        <Link
          href="/signout"
          className="block w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
        >
          Sign Out
        </Link>
      </div>
    </aside>
  );
}