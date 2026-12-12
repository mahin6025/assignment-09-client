"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import Link from "next/link";

export default function CustomerOverview() {
  const { data: session, isPending } = authClient.useSession();
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    acceptedOrders: 0,
    rejectedOrders: 0,
    recentPendingOrders: [],
  });
  const [loading, setLoading] = useState(true);

  const userName = session?.user?.name || "User";

  useEffect(() => {
    if (isPending || !session) return;

    const fetchStats = async () => {
      try {
        const email = session.user.email;
        const { data: tokenData } = await authClient.token();
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/customer/stats/${email}`, {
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
      
      {/* ১. Welcome Message */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
          Welcome back, <span className="text-red-600">{userName}</span>! 👋
        </h1>
        <p className="text-gray-600">
          Here is an overview of your recent activity and orders.
        </p>
      </div>

      {/* ২. Stats Cards (4 Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Total Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Total Orders</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.totalOrders}</h3>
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
            <p className="text-sm text-gray-500 font-medium">Pending</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.pendingOrders}</h3>
          </div>
        </div>

        {/* Accepted Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-green-50 text-green-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Accepted</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.acceptedOrders}</h3>
          </div>
        </div>

        {/* Rejected Orders */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Rejected</p>
            <h3 className="text-2xl font-bold text-gray-900">{stats.rejectedOrders}</h3>
          </div>
        </div>

      </div>

      {/* ৩. Recent Pending Orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Your Recent Orders</h2>
          <Link href="/dashboard/customer/orders" className="text-sm text-red-600 font-semibold hover:underline">
            View All
          </Link>
        </div>
        
        <div className="p-6">
          {stats.recentPendingOrders && stats.recentPendingOrders.length > 0 ? (
            <div className="space-y-4">
              {stats.recentPendingOrders.map((order) => (
                <div key={order._id} className="flex justify-between items-center p-4 bg-gray-50 rounded-xl border border-gray-100">
                  <div>
                    <p className="font-bold text-gray-900">{order.items[0]?.name || "Multiple items"}</p>
                    <p className="text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-600">${order.totalAmount}</p>
                    <span className="text-xs font-bold uppercase text-yellow-600">Pending</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 flex flex-col items-center justify-center">
              <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">No pending orders</h3>
              <p className="text-gray-500 text-sm max-w-xs mx-auto mb-4">
                You have no pending orders at the moment.
              </p>
              <Link href="/menu" className="bg-red-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-red-700 transition">
                Browse Menu
              </Link>
            </div>
          )}
        </div>
      </div>

    </div>
  );
}