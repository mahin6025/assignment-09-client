"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import Link from "next/link";

export default function AdminOverview() {
  const { data: session, isPending } = authClient.useSession();
  const [stats, setStats] = useState({
    totalVendors: 0,
    totalCustomers: 0,
    totalMenuItems: 0,
    totalTransactions: 0,
    recentItems: [],
  });
  const [loading, setLoading] = useState(true);

  const userName = session?.user?.name || "Admin";

  useEffect(() => {
    if (isPending || !session) return;

    const fetchStats = async () => {
      try {
        const { data: tokenData } = await authClient.token();
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/stats`, {
  headers: { "Authorization": `Bearer ${tokenData?.token}` }
});
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch admin stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [session, isPending]);

  if (isPending || loading) {
    return <div className="text-center py-20">Loading admin dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      
      {/* ১. Punch Line / Welcome */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Welcome to Control Center, <span className="text-red-600">{userName}</span>! 🛡️
        </h1>
        <p className="text-gray-600">
          Here is a quick overview of your platform performance and recent activities.
        </p>
      </div>

      {/* ২. Stats Cards (৪টি কার্ড) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Registered Vendors */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Registered Vendors</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalVendors}</h3>
          </div>
        </div>

        {/* Registered Customers */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Registered Customers</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalCustomers}</h3>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Menu Items</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalMenuItems}</h3>
          </div>
        </div>

        {/* Transactions */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Transactions</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalTransactions}</h3>
          </div>
        </div>

      </div>

      {/* ৩. Recently Submitted Items Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Recently Submitted Items</h2>
          <Link href="/dashboard/admin/items" className="text-sm text-red-600 font-semibold hover:underline">
            View All
          </Link>
        </div>
        
        {/* Recently Submitted Table */}
        {stats.recentItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">Item</th>
                  <th className="p-4 font-semibold">Vendor</th>
                  <th className="p-4 font-semibold">Price</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentItems.map((item) => (
                  <tr key={item._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4 flex items-center gap-3">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-10 h-10 rounded-lg object-cover border border-gray-200" 
                      />
                      <span className="font-bold text-gray-900">{item.name}</span>
                    </td>
                    <td className="p-4 text-gray-600">{item.vendorName}</td>
                    <td className="p-4 font-semibold text-gray-900">${item.price}</td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-yellow-100 text-yellow-700">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Empty State */
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-800 mb-1">No Recent Items</h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto">
              When vendors submit new menu items, they will appear here for your review and approval.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}