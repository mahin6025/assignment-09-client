"use client";

export default function ManageUsers() {
  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Manage Users</h1>
        <p className="text-gray-600 mt-2">View and manage all registered users of PizzaHub.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">PizzaHub People</h2>
          {/* <span className="text-sm text-gray-500 font-medium">Total: 0</span> */}
        </div>

        {/* Empty State (No Users yet) */}
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Users Found</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            There are no registered users at the moment. Once users sign up, they will appear here.
          </p>
        </div>

        {/* 
          ভবিষ্যতে যখন ডাটাবেস থেকে ডাটা আসবে, তখন আমরা উপরের "Empty State" টা সরিয়ে 
          নিচের মতো একটা টেবিল দেখাবো:
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                  <th className="p-4">Name</th>
                  <th className="p-4">Email</th>
                  <th className="p-4">Role</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 font-medium text-gray-800">John Doe</td>
                  <td className="p-4 text-gray-600">john@example.com</td>
                  <td className="p-4"><span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-xs">Vendor</span></td>
                  <td className="p-4"><button className="text-red-600 hover:underline">Delete</button></td>
                </tr>
              </tbody>
            </table>
          </div>
        */}

      </div>

    </div>
  );
}