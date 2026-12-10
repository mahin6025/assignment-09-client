"use client"; // পেজ লেভেলে ক্লায়েন্ট কম্পোনেন্ট হিসেবে ডিক্লেয়ার করা হলো

import MenuHeader from "@/app/components/MenuHeader"; // তোমার পাথ অনুযায়ী চেক করে নিও

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      
      {/* Menu Header (যেখানে সার্চ, ফিল্টার এবং ক্যাটাগরি আছে) */}
      <MenuHeader />
      
      {/* Pizza Cards Section */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
         
         {/* 
           এখানে তোমার পিৎজার কার্ডগুলো (Grid) দেখাবে।
           ভবিষ্যতে এখানে আমরা Express API থেকে ডাটা এনে কার্ড দেখাবো।
         */}
         
         <div className="text-center py-20 text-gray-500">
            <p>No pizzas found yet. We will add them soon!</p>
         </div>

      </div>
    </main>
  );
}