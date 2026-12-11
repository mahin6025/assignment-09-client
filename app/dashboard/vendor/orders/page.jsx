"use client";

import Link from "next/link";

export default function CustomerOrders() {
  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Customer Orders</h1>
        <p className="text-gray-600 mt-2">Manage incoming orders from your customers here.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Customer Orders</h2>
        </div>

        {/* Empty State (No orders yet) */}
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Orders Found</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            You have not received any orders yet. Once customers place orders, they will appear here.
          </p>
        </div>

        {/* 
          ভবিষ্যতে যখন ডাটাবেস থেকে ডাটা আসবে, তখন আমরা উপরের "Empty State" টা সরিয়ে 
          নিচের মতো একটা টেবিল দেখাবো:
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 transition">
                  <td className="p-4">#1001</td>
                  <td className="p-4">John Doe</td>
                  <td className="p-4">2x Pepperoni Pizza</td>
                  <td className="p-4">$25.98</td>
                  <td className="p-4"><span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs">Pending</span></td>
                  <td className="p-4 flex gap-2">
                    <button className="text-green-600 font-medium hover:underline">Accept</button>
                    <button className="text-red-600 font-medium hover:underline">Reject</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        */}

      </div>

    </div>
  );
}