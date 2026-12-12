"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { authClient } from "@/app/lib/auth-client";

export default function CustomerOrders() {
  const { data: session, isPending } = authClient.useSession();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending || !session) return;

    const fetchOrders = async () => {
      try {
        const email = session.user.email;
        const { data: tokenData } = await authClient.token();
        
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/orders/customer/${email}`, {
          headers: {
            "Authorization": `Bearer ${tokenData?.token}`,
          },
        });
        
        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [session, isPending]);

  if (isPending || loading) {
    return <div className="text-center py-20">Loading orders...</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">My Orders</h1>
        <p className="text-gray-600 mt-2">Track and manage all your recent pizza orders here.</p>
      </div>

      {/* Orders Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Order History</h2>
          <span className="text-sm text-gray-500 font-medium">Total: {orders.length}</span>
        </div>

        {/* Orders Table */}
        {orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">Order ID</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Items</th>
                  <th className="p-4 font-semibold">Total</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4 text-gray-800 font-medium">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>
                    <td className="p-4 text-gray-600">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'short', day: 'numeric'
                      })}
                    </td>
                    <td className="p-4 text-gray-600">
                      {order.items.map((i) => `${i.name} (x${i.quantity})`).join(", ")}
                    </td>
                    <td className="p-4 font-semibold text-gray-900">${order.totalAmount}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        order.status === "accepted" ? "bg-green-100 text-green-700" :
                        order.status === "rejected" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {order.status}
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
        )}

      </div>

    </div>
  );
}