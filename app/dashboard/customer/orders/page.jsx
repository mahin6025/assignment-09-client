"use client";

export default function CustomerOrders() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">My Orders</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
              <th className="p-4 font-semibold">Order ID</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Items</th>
              <th className="p-4 font-semibold">Total</th>
              <th className="p-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-50">
              <td className="p-4 text-gray-800">#ORD-1001</td>
              <td className="p-4 text-gray-600">12 Oct, 2026</td>
              <td className="p-4 text-gray-600">1x Meat Lovers Pizza</td>
              <td className="p-4 font-semibold text-gray-800">$15.99</td>
              <td className="p-4">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Delivered</span>
              </td>
            </tr>
            <tr className="border-b border-gray-50">
              <td className="p-4 text-gray-800">#ORD-1002</td>
              <td className="p-4 text-gray-600">14 Oct, 2026</td>
              <td className="p-4 text-gray-600">2x Classic Pizzas</td>
              <td className="p-4 font-semibold text-gray-800">$25.00</td>
              <td className="p-4">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">Preparing</span>
              </td>
            </tr>
            {/* এখানে ভবিষ্যতে ডাটাবেস থেকে কাস্টমারের অর্ডার লিস্ট আসবে */}
          </tbody>
        </table>
      </div>
    </div>
  );
}