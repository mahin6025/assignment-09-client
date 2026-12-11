"use client";

import { authClient } from "@/app/lib/auth-client";

export default function CustomerOverview() {
  const { data: session } = authClient.useSession();
  const userName = session?.user?.name || "User";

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

      {/* ২. Stats Cards (Total, Pending, Accepted, Rejected) */}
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
            <h3 className="text-2xl font-bold text-gray-900">0</h3>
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
            <h3 className="text-2xl font-bold text-gray-900">0</h3>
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
            <h3 className="text-2xl font-bold text-gray-900">0</h3>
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
            <h3 className="text-2xl font-bold text-gray-900">0</h3>
          </div>
        </div>

      </div>

      {/* ৩. Recent Orders Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-bold text-gray-900">Your Recent Orders</h2>
          <a href="/dashboard/customer/orders" className="text-sm text-red-600 font-semibold hover:underline">
            View All
          </a>
        </div>
        
        {/* এখানে কোনো ডাটা নেই, তাই একটি খালি মেসেজ দেখানো হচ্ছে */}
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h3 className="text-lg font-bold text-gray-800 mb-1">No orders yet</h3>
          <p className="text-gray-500 text-sm max-w-xs mx-auto mb-4">
            You have not placed any orders yet. Browse our menu and grab your favorite pizza!
          </p>
          <a href="/menu" className="bg-red-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-red-700 transition">
            Browse Menu
          </a>
        </div>
      </div>

    </div>
  );
}