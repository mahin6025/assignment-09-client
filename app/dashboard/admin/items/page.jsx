"use client";

export default function ManageMenuItems() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Menu Items</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
              <th className="p-4 font-semibold">Item Name</th>
              <th className="p-4 font-semibold">Vendor</th>
              <th className="p-4 font-semibold">Price</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-50">
              <td className="p-4 text-gray-800 font-medium">Pepperoni Pizza</td>
              <td className="p-4 text-gray-600">Salah Pizza</td>
              <td className="p-4 font-semibold text-gray-800">$12.99</td>
              <td className="p-4">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">Pending</span>
              </td>
              <td className="p-4 flex gap-2">
                <button className="text-green-600 font-medium hover:underline">Approve</button>
                <button className="text-red-600 font-medium hover:underline">Reject</button>
              </td>
            </tr>
            {/* এখানে সব ভেন্ডরের মেনু আইটেম আসবে */}
          </tbody>
        </table>
      </div>
    </div>
  );
}