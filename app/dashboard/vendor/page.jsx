"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import Link from "next/link";

export default function VendorOverview() {
  const { data: session, isPending } = authClient.useSession();
  const [stats, setStats] = useState({
    totalItems: 0,
    activeItems: 0,
    pendingOrders: 0,
    acceptedOrders: 0,
    recentOrders: [], // নতুন স্টেট
  });
  const [loading, setLoading] = useState(true);

  const userName = session?.user?.name || "Vendor";

  useEffect(() => {
    if (isPending || !session) return;

    const fetchStats = async () => {
      try {
        const email = session.user.email; 
        const { data: tokenData } = await authClient.token();
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/vendor/stats/${email}`, {
          headers: {
            "Authorization": `Bearer ${tokenData?.token}`, 
          },
        });
        
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [session, isPending]);

  if (isPending || loading) {
    return <div className="text-center py-20">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      
      {/* ১. Punch Line / Welcome */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Keep up the great work, <span className="text-red-600">{userName}</span>! 🚀
        </h1>
        <p className="text-gray-600">
          Here is what is happening with your pizza business today. Manage your menu and track orders here.
        </p>
      </div>

      {/* ২. Stats Cards (4 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Menu Items */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Menu Items</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalItems}</h3>
          </div>
        </div>

        {/* Active Items */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Active Items</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.activeItems}</h3>
          </div>
        </div>

        {/* Pending Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-yellow-50 text-yellow-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Pending Orders</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.pendingOrders}</h3>
          </div>
        </div>

        {/* Accepted Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Accepted Orders</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.acceptedOrders}</h3>
          </div>
        </div>

      </div>

      {/* ৩. নিচের ২টি বড় কার্ড (৭০% এবং ৩০% রেশিও) */}
      <div className="grid grid-cols-1 lg:grid-cols-10 gap-6">
        
        {/* Left Card: Recent Customer Orders (70% / col-span-7) */}
        <div className="lg:col-span-7 bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
            <h2 className="text-xl font-bold text-gray-900">Recent Customer Orders</h2>
            <Link href="/dashboard/vendor/orders" className="text-sm text-red-600 font-semibold hover:underline">
              View All
            </Link>
          </div>
          
          {/* Recent Orders List */}
          <div className="p-6 flex-1">
            {stats.recentOrders && stats.recentOrders.length > 0 ? (
              <div className="space-y-4">
                {stats.recentOrders.map((order) => (
                  <div key={order._id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div>
                      <p className="font-bold text-gray-900">{order.customerName}</p>
                      <p className="text-sm text-gray-500">{order.items[0]?.name || "Multiple items"}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-600">${order.totalAmount}</p>
                      <span className={`text-xs font-bold uppercase ${
                        order.status === "pending" ? "text-yellow-600" : 
                        order.status === "accepted" ? "text-green-600" : "text-red-600"
                      }`}>{order.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-center h-full py-10">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-1">No orders yet</h3>
                <p className="text-gray-500 text-sm max-w-xs mx-auto">
                  When customers place orders, they will appear here for you to accept or reject.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Card: Subscription / Premium (30% / col-span-3) */}
        <div className="lg:col-span-3 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-lg border border-gray-700 flex flex-col text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
          
          <div className="p-6 border-b border-gray-700 relative z-10">
            <h2 className="text-xl font-bold">Upgrade to Premium</h2>
          </div>
          <div className="p-6 flex-1 flex flex-col justify-between relative z-10">
            <div>
              <p className="text-gray-300 text-sm mb-4">
                Get featured on the homepage and boost your sales.
              </p>
              <ul className="space-y-2 mb-6 text-sm">
                <li className="flex items-center gap-2 text-gray-200">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Priority support
                </li>
                <li className="flex items-center gap-2 text-gray-200">
                  <svg className="w-4 h-4 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                  Featured listings
                </li>
              </ul>
            </div>
            <Link 
              href="/dashboard/vendor/subscription"
              className="w-full bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition text-center block"
            >
              View Plans
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
}