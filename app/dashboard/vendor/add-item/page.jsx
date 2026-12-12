"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client"; // তোমার পাথ অনুযায়ী চেক করে নিও

export default function AddMenuItem() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();
  
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);

  // ১. ইউজার প্রিমিয়াম কিনা চেক করা
  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.push("/signin"); // লগইন না থাকলে
      } else if (!session.user.premium) {
        // প্রিমিয়াম না থাকলে সাবস্ক্রিপশন পেজে পাঠিয়ে দেওয়া
        router.push("/dashboard/vendor/subscription");
      }
    }
  }, [session, isPending, router]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // সেফটি চেক
    if (!session?.user?.premium) {
      alert("You need a Premium subscription to add menu items.");
      return;
    }

    setLoading(true);
    
    // ভবিষ্যতে এখানে Express API-তে fetch করবে
    console.log("Sending to backend:", formData);

    setTimeout(() => {
      alert("Item added successfully! Waiting for Admin approval.");
      setLoading(false);
      router.push("/dashboard/vendor/items");
    }, 1000);
  };

  // সেশন লোড হওয়ার সময় স্ক্রিনে কিছু দেখাবে না
  if (isPending) {
    return <div className="text-center py-20">Checking your subscription status...</div>;
  }

  // প্রিমিয়াম না হলে বা সেশন না থাকলে পেজ দেখাবে না (কারণ সে ইতিমধ্যে রিডাইরেক্ট হচ্ছে)
  if (!session?.user?.premium) {
    return null;
  }

  return (
    <div className="space-y-6">
      
      {/* Page Title */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Add Menu Item</h1>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden max-w-3xl">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
          <h2 className="text-xl font-bold text-gray-800">Add Something Mouthwatering 🍕</h2>
          <p className="text-xs text-gray-500 font-medium">
            * Items will appear in the Browse Menu after Admin approval.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          
          {/* Item Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
              placeholder="e.g. Spicy Pepperoni Pizza"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          {/* Category & Price */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition bg-white"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="" disabled>Select a category</option>
                <option value="Classic Pizzas">Classic Pizzas</option>
                <option value="Vegetarian Pizzas">Vegetarian Pizzas</option>
                <option value="Meat Lovers">Meat Lovers</option>
                <option value="Specialty Pizzas">Specialty Pizzas</option>
                <option value="Sides & Appetizers">Sides & Appetizers</option>
                <option value="Beverages & Desserts">Beverages & Desserts</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
              <input
                type="number"
                step="0.01"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
                placeholder="12.99"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows="4"
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
              placeholder="Describe the ingredients and taste..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>

          {/* Image URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Image URL</label>
            <input
              type="url"
              required
              className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition"
              placeholder="https://example.com/pizza.jpg"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex justify-end border-t border-gray-100">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-bold text-white transition bg-red-600 hover:bg-red-700 shadow-md disabled:opacity-70"
            >
              {loading ? (
                "Processing..."
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Awaiting Approval
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}