"use client";

import Link from "next/link";

export default function CustomerOrders() {
  return (
    <div className="space-y-6">
      
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">My Orders</h1>
        <p className="text-gray-600 mt-2">Track and manage all your recent pizza orders here.</p>
      </div>

      {/* Orders Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header (Optional, but helps if there are multiple items) */}
        <div className="p-6 border-b border-gray-100 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-800">Order History</h2>
        </div>

        {/* Empty State (No Orders) */}
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Orders Found</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            You have not placed any orders yet. Once you place an order, it will appear here with its status.
          </p>
          <Link 
            href="/menu" 
            className="bg-red-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition shadow-md"
          >
            Start Ordering
          </Link>
        </div>

        {/* 
          ভবিষ্যতে যখন ডাটাবেস থেকে ডাটা আসবে, তখন আমরা উপরের "Empty State" টা সরিয়ে 
          নিচের মতো একটা টেবিল বা লিস্ট দেখাবো:
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-4">#1001</td>
                  <td className="p-4">12 Oct, 2026</td>
                  <td className="p-4">$15.99</td>
                  <td className="p-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs">Delivered</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        */}

      </div>

    </div>
  );
}