"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";


export default function MyMenuItems() {
  const { data: session, isPending } = authClient.useSession();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    if (isPending) return;

    if (!session) {
      router.push("/signin");
      return;
    }

    const fetchMyMenuItems = async () => {
      try {
        const email = session.user.email;
        // Express API থেকে ডাটা আনা হচ্ছে
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/my-menu-items/${email}`);
        if (res.ok) {
          const data = await res.json();
          setMenuItems(data);
        }
      } catch (error) {
        console.error("Error fetching menu items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMyMenuItems();
  }, [session, isPending, router]);

  // স্ট্যাটাস অনুযায়ী রঙ নির্ধারণ
  const getStatusBadge = (status) => {
    if (status === "approved") {
      return "bg-green-100 text-green-700";
    }
    return "bg-yellow-100 text-yellow-700"; // pending
  };

  if (isPending || loading) {
    return <div className="text-center py-20">Loading your menu items...</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Page Header with Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Menu Items</h1>
        </div>
        <Link 
          href="/dashboard/vendor/add-item" 
          className="inline-flex items-center justify-center gap-2 bg-red-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-red-700 transition shadow-sm whitespace-nowrap"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Item
        </Link>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h2 className="text-lg font-bold text-gray-800">Your Menu Items</h2>
          <p className="text-xs text-gray-500 font-medium">
            * Items will appear in the Browse Menu after Admin approval.
          </p>
        </div>

        {/* Menu Items Table (যদি ডাটা থাকে) */}
        {menuItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">Item</th>
                  <th className="p-4 font-semibold">Category</th>
                  <th className="p-4 font-semibold">Price</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {menuItems.map((item) => (
                  <tr key={item._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4 flex items-center gap-3">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-12 h-12 rounded-lg object-cover border border-gray-200" 
                      />
                      <span className="font-bold text-gray-900">{item.name}</span>
                    </td>
                    <td className="p-4 text-gray-600">{item.category}</td>
                    <td className="p-4 font-semibold text-gray-900">${item.price}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${getStatusBadge(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4">
                      <button className="text-red-600 hover:underline text-sm font-medium">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          
          /* Empty State (যদি কোনো ডাটা না থাকে) */
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Menu Items Found</h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              You have not added any items to your menu yet. Start by adding your first delicious pizza!
            </p>
            <Link 
              href="/dashboard/vendor/add-item" 
              className="bg-red-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition shadow-md"
            >
              Add Your First Item
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}