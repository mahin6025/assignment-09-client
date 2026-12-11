"use client";

import Link from "next/link";

export default function MyMenuItems() {
  return (
    <div className="space-y-6">
      
      {/* Page Header with Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Menu Items</h1>
        </div>
        
        {/* Add Item Button */}
        <Link 
          href="/dashboard/vendor/add-item" 
          className="inline-flex items-center justify-center gap-2 bg-red-600 text-white font-bold px-6 py-2.5 rounded-xl hover:bg-red-700 transition shadow-sm whitespace-nowrap"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Add Item
        </Link>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h2 className="text-lg font-bold text-gray-800">Your Menu Items</h2>
          <p className="text-xs text-gray-500 font-medium">
            * Items will appear in the Browse Menu after Admin approval.
          </p>
        </div>

        {/* Empty State (No items added yet) */}
        <div className="p-12 text-center flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Menu Items Found</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            You have not added any items to your menu yet. Start by adding your first delicious pizza!
          </p>
          <Link 
            href="/dashboard/vendor/add-item" 
            className="bg-red-600 text-white font-bold px-8 py-3 rounded-xl hover:bg-red-700 transition shadow-md"
          >
            Add Your First Item
          </Link>
        </div>

      </div>

    </div>
  );
}