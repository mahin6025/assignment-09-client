"use client";

export default function ManageMenuItems() {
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
          <span className="text-sm text-gray-500 font-medium">Pending Approval</span>
        </div>

        {/* Empty State (No items yet) */}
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

        {/* 
          ভবিষ্যতে যখন ডাটাবেস থেকে ডাটা আসবে, তখন আমরা উপরের "Empty State" টা সরিয়ে 
          নিচের মতো একটা টেবিল দেখাবো:
          
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b">
                  <th className="p-4">Item</th>
                  <th className="p-4">Vendor</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50 transition">
                  <td className="p-4 flex items-center gap-3">
                     <img src="..." className="w-10 h-10 rounded-md object-cover" />
                     <span className="font-medium text-gray-800">Pepperoni Pizza</span>
                  </td>
                  <td className="p-4 text-gray-600">Salah's Pizza</td>
                  <td className="p-4 font-semibold">$12.99</td>
                  <td className="p-4 flex gap-2">
                    <button className="bg-green-100 text-green-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-green-200">Approve</button>
                    <button className="bg-red-100 text-red-700 px-3 py-1 rounded-md text-xs font-bold hover:bg-red-200">Reject</button>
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