"use client";

export default function ManageUsers() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Manage Users</h1>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-sm text-gray-600">
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Role</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-50">
              <td className="p-4 text-gray-800 font-medium">John Doe</td>
              <td className="p-4 text-gray-600">john@example.com</td>
              <td className="p-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">Customer</span>
              </td>
              <td className="p-4">
                <button className="text-red-600 font-medium hover:underline">Delete</button>
              </td>
            </tr>
            <tr className="border-b border-gray-50">
              <td className="p-4 text-gray-800 font-medium">Salah</td>
              <td className="p-4 text-gray-600">salah@example.com</td>
              <td className="p-4">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">Vendor</span>
              </td>
              <td className="p-4">
                <button className="text-red-600 font-medium hover:underline">Delete</button>
              </td>
            </tr>
            {/* এখানে ডাটাবেস থেকে সব ইউজারের ডাটা আসবে */}
          </tbody>
        </table>
      </div>
    </div>
  );
}