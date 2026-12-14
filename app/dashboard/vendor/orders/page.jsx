"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import toast from "react-hot-toast";

export default function CustomerOrders() {
  const { data: session, isPending } = authClient.useSession();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // ডাটা ফেচ করার ফাংশন
  const fetchOrders = async () => {
    try {
      const email = session.user.email;
      const { data: tokenData } = await authClient.token();
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/orders/vendor/${email}`, {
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

  useEffect(() => {
    if (isPending || !session) return;
    fetchOrders();
  }, [session, isPending]);

  // Accept/Reject হ্যান্ডলার
  const handleStatusUpdate = async (orderId, newStatus) => {
    if (!confirm(`Are you sure you want to ${newStatus} this order?`)) return;

    const toastId = toast.loading(`Updating order...`);

    try {
      const { data: tokenData } = await authClient.token();

      // const toastId = toast.loading(`Updating order...`);
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${tokenData?.token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        toast.success(`Order ${newStatus} successfully!`, { id: toastId });
        fetchOrders(); // ডাটা রিফ্রেশ
      } else {
        toast.error("Failed to update order status.", { id: toastId });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!", { id: toastId });
    }
  };

  if (isPending || loading) {
    return <div className="text-center py-20">Loading orders...</div>;
  }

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
          <span className="text-sm text-gray-500 font-medium">Total: {orders.length}</span>
        </div>

        {/* Orders Table */}
        {orders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">Customer</th>
                  <th className="p-4 font-semibold">Items</th>
                  <th className="p-4 font-semibold">Total</th>
                  <th className="p-4 font-semibold">Address</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4">
                      <p className="font-bold text-gray-900">{order.customerName}</p>
                      <p className="text-xs text-gray-500">{order.customerEmail}</p>
                    </td>
                    <td className="p-4 text-gray-600">
                      {order.items.map((i) => `${i.name} (x${i.quantity})`).join(", ")}
                    </td>
                    <td className="p-4 font-semibold text-gray-900">${order.totalAmount}</td>
                    <td className="p-4 text-gray-600 text-sm max-w-xs truncate">
                      {order.deliveryAddress}
                    </td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        order.status === "accepted" ? "bg-green-100 text-green-700" :
                        order.status === "rejected" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      {order.status === "pending" && (
                        <>
                          <button 
                            onClick={() => handleStatusUpdate(order._id, "accepted")}
                            className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-green-200 transition"
                          >
                            Accept
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(order._id, "rejected")}
                            className="bg-red-100 text-red-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-200 transition"
                          >
                            Reject
                          </button>
                        </>
                      )}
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
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Orders Found</h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              You have not received any orders yet. Once customers place orders, they will appear here.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}