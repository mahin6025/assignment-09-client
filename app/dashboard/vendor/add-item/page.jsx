"use client";

import { useState } from "react";

export default function AddMenuItem() {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Classic Pizzas",
    description: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // এখানে Express ব্যাকএন্ডে ডাটা পাঠানোর API কল করতে হবে
    console.log("Item added:", formData);
    alert("Menu item added successfully! (Backend connection pending)");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Add New Menu Item</h1>
      
      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Item Name</label>
            <input
              type="text"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 outline-none"
              placeholder="e.g. Pepperoni Pizza"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Price ($)</label>
            <input
              type="number"
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 outline-none"
              placeholder="12.99"
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 outline-none bg-white"
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              <option>Classic Pizzas</option>
              <option>Vegetarian Pizzas</option>
              <option>Meat Lovers</option>
              <option>Beverages & Desserts</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 outline-none"
              placeholder="Describe your item..."
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition"
          >
            Add Menu Item
          </button>
        </form>
      </div>
    </div>
  );
}