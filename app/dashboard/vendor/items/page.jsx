"use client";

export default function MyMenuItems() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">My Menu Items</h1>
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <p className="text-gray-500">You have not added any menu items yet.</p>
        {/* এখানে ভবিষ্যতে ডাটাবেস থেকে মেনু আইটেম লিস্ট করে দেখাবে */}
      </div>
    </div>
  );
}