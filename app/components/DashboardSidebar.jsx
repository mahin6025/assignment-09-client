"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";

export default function DashboardSidebar() {
  const { data: session } = authClient.useSession();
  const pathname = usePathname();
  const router = useRouter();

  if (!session?.user) return null;

  const role = session.user.role || "customer";

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  const getMenuItems = () => {
    if (role === "vendor") {
      return [
        { name: "Overview", href: "/dashboard/vendor" },
        { name: "My Menu Items", href: "/dashboard/vendor/items" },
        { name: "Add Menu Items", href: "/dashboard/vendor/add-item" },
        { name: "Customer Orders", href: "/dashboard/vendor/orders" },
        { name: "Subscription", href: "/dashboard/vendor/subscription" },
      ];
    } else if (role === "admin") {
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
    // h-screen এবং flex-col দেওয়া হলো যাতে পুরো স্ক্রিনের উচ্চতা নেয়
    <aside className="hidden md:flex w-64 bg-white border-r border-gray-200 h-full flex-col justify-between">
      
      {/* উপরের স্ক্রলেবল অংশ - flex-1 দেওয়া হলো যাতে বাকি জায়গা নেয় */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Profile Section */}
        <div className="flex flex-col items-center mb-8 pb-6 border-b border-gray-100">
          <img
            src={session.user.image || `https://ui-avatars.com/api/?name=${session.user.name || 'User'}&background=CC0000&color=fff`}
            alt="Profile"
            className="w-20 h-20 rounded-full object-cover border-4 border-red-50 mb-3"
          />
          <h2 className="text-lg font-bold text-gray-800 text-center">{session.user.name}</h2>
          <p className="text-sm text-red-600 font-semibold uppercase tracking-wide">{role}</p>
        </div>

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

      {/* Fixed Bottom Section (Settings & Signout) - এখানে flex-shrink-0 দেওয়া হলো যাতে কেটে না যায় */}
      <div className="p-6 border-t border-gray-100 bg-white flex-shrink-0">
        <Link
          href="/profile/edit"
          className="block px-4 py-2.5 rounded-xl text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition mb-1"
        >
          Profile Settings
        </Link>
        <button
          onClick={handleSignOut}
          className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium text-red-600 hover:bg-red-50 transition"
        >
          Sign Out
        </button>
      </div>
    </aside>
  );
}