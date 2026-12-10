"use client";

export default function Transactions() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Transactions</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
              <th className="p-4 font-semibold">Transaction ID</th>
              <th className="p-4 font-semibold">User</th>
              <th className="p-4 font-semibold">Amount</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-50">
              <td className="p-4 text-gray-800 font-medium">TXN-9934</td>
              <td className="p-4 text-gray-600">john@example.com</td>
              <td className="p-4 font-semibold text-gray-800">$15.99</td>
              <td className="p-4 text-gray-600">12 Oct, 2026</td>
              <td className="p-4">
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Completed</span>
              </td>
            </tr>
            {/* এখানে Stripe বা অ্যাপের সব ট্রানজেকশন আসবে */}
          </tbody>
        </table>
      </div>
    </div>
  );
}