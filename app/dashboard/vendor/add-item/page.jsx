"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client";
import toast from "react-hot-toast";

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
        router.push("/signin"); 
      } else if (!session.user.premium) {
        router.push("/dashboard/vendor/subscription");
      }
    }
  }, [session, isPending, router]);

  // ২. ফর্ম সাবমিট লজিক (Backend API কানেকশন)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!session?.user?.premium) {
       toast.error("You need a Premium subscription to add menu items.");
      return;
    }

    setLoading(true);
     const toastId = toast.loading("Submitting your item...");
    
    try {
      // Better Auth থেকে টোকেন নেওয়া
      const { data: tokenData } = await authClient.token();
      
      if (!tokenData?.token) {
        toast.error("Authentication failed. Please log in again.");
        setLoading(false);
        return;
      }

      // Express API-তে ডাটা পাঠানো
      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/menu-items`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({
          name: formData.name,
          category: formData.category,
          price: parseFloat(formData.price), // সংখ্যায় কনভার্ট করা হলো
          description: formData.description,
          image: formData.image,
        }),
      });

      const data = await res.json();

      if (res.ok) {
         toast.success("Item submitted for approval!", { id: toastId });
        router.push("/dashboard/vendor/items"); // সফল হলে My Menu Items পেজে যাবে
      } else {
        toast.error(data.message || "Failed to add menu item.", { id: toastId });
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Something went wrong. Please try again.", { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  if (isPending) {
    return <div className="text-center py-20">Checking your subscription status...</div>;
  }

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