"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import toast from "react-hot-toast";


export default function ManageMenuItems() {
  const { data: session, isPending } = authClient.useSession();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  

  // ডাটা ফেচ করা
  const fetchMenuItems = async () => {
    try {
      // টোকেন নেওয়া
      const { data: tokenData } = await authClient.token();
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/admin/menu-items`, {
  headers: { "Authorization": `Bearer ${tokenData?.token}` }
});
      
      if (res.ok) {
        const data = await res.json();
        setMenuItems(data);
      } else {
        console.error("Failed to fetch menu items");
      }
    } catch (error) {
      console.error("Error fetching menu items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isPending || !session) return;
    fetchMenuItems ();
  }, [session, isPending]);

  // Approve, Reject, Delete অ্যাকশন
  const handleAction = async (id, action) => {
    if (!confirm(`Are you sure you want to ${action} this item?`)) return;

    const toastId = toast.loading(`Processing ${action}...`);

    try {
      const { data: tokenData } = await authClient.token();
      let url = `${process.env.NEXT_PUBLIC_SERVER_URL}/menu-items/${id}`;
      let method = "PATCH";

      if (action === "approve") {
        url = `${url}/approve`;
      } else if (action === "reject") {
        url = `${url}/reject`;
      } else if (action === "delete") {
        method = "DELETE";
      }
      // const toastId = toast.loading(`Processing ${action}...`);

      const res = await fetch(url, {
        method,
        headers: {
          "Authorization": `Bearer ${tokenData?.token}`,
        },
      });

      if (res.ok) {
        toast.success(`Item ${action}d successfully!`, { id: toastId });
        fetchMenuItems(); // ডাটা রিফ্রেশ
      } else {
        const errorData = await res.json();
         toast.error(errorData.message || `Failed to ${action} item.`, { id: toastId });
      }
    } catch (error) {
      console.error(`Error trying to ${action}:`, error);
      toast.error("Something went wrong!", { id: toastId });
      
    }
  };

  if (isPending || loading) {
    return <div className="text-center py-20">Loading menu items...</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Manage Menu Items</h1>
        <p className="text-gray-600 mt-2">Review and approve menu items submitted by vendors.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Menu Reviews</h2>
          <span className="text-sm text-gray-500 font-medium">Total: {menuItems.length}</span>
        </div>

        {/* Menu Items Table */}
        {menuItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">Item</th>
                  <th className="p-4 font-semibold">Vendor</th>
                  <th className="p-4 font-semibold">Price</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Actions</th>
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
                      <div>
                        <p className="font-bold text-gray-900">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.category}</p>
                      </div>
                    </td>
                    <td className="p-4 text-gray-600">{item.vendorName}</td>
                    <td className="p-4 font-semibold text-gray-900">${item.price}</td>
                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        item.status === "approved" ? "bg-green-100 text-green-700" :
                        item.status === "rejected" ? "bg-red-100 text-red-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      {item.status === "pending" && (
                        <>
                          <button 
                            onClick={() => handleAction(item._id, "approve")}
                            className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-green-200 transition"
                          >
                            Approve
                          </button>
                          <button 
                            onClick={() => handleAction(item._id, "reject")}
                            className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-yellow-200 transition"
                          >
                            Reject
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => handleAction(item._id, "delete")}
                        className="bg-red-100 text-red-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-200 transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Empty State */
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-yellow-50 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Items to Review</h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              There are currently no pending menu items. When vendors submit new items, they will appear here for your review.
            </p>
          </div>
        )}

      </div>

    </div>
  );
}