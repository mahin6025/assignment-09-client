"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation"; // useRouter যোগ করা হলো

function MenuHeaderContent() {
  const searchParams = useSearchParams();
  const router = useRouter(); // রাউটার ইনিশিয়ালাইজ
  const categoryQuery = searchParams.get("category");

  const categories = [
    "All",
    "Classic Pizzas",
    "Vegetarian Pizzas",
    "Meat Lovers",
    "Specialty Pizzas",
    "Sides & Appetizers",
    "Beverages & Desserts",
  ];

  const [activeTab, setActiveTab] = useState("All");

  // URL থেকে কুয়েরি অনুযায়ী অ্যাক্টিভ ট্যাব সেট করা
  useEffect(() => {
    if (categoryQuery) {
      const matchedCategory = categories.find(
        (cat) =>
          cat.toLowerCase().replace(/ /g, "-").replace(/&/g, "and") ===
          categoryQuery
      );
      if (matchedCategory) {
        setActiveTab(matchedCategory);
      }
    } else {
      setActiveTab("All");
    }
  }, [categoryQuery]);

  // বাটনে ক্লিক করলে URL আপডেট করার ফাংশন
  const handleCategoryClick = (category) => {
    setActiveTab(category); // UI আপডেট

    // URL আপডেট
    if (category === "All") {
      router.push("/menu"); // All হলে কুয়েরি ছাড়া
    } else {
      const formattedCategory = category.toLowerCase().replace(/ /g, "-").replace(/&/g, "and");
      router.push(`/menu?category=${formattedCategory}`);
    }
  };

  return (
    <div className="w-full bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        
        {/* Header Title */}
        <div className="text-center mb-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
            Browse <span className="text-red-600">Menu</span>
          </h1>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px bg-gray-300 w-16 md:w-24"></div>
            <p className="text-gray-500 text-sm md:text-base flex items-center gap-1">
              Find your favorite pizza and order now!
              <span className="text-red-500 text-lg">🍕</span>
            </p>
            <div className="h-px bg-gray-300 w-16 md:w-24"></div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="w-full flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search for pizzas..."
              className="w-full pl-11 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition text-gray-800 placeholder-gray-400 bg-gray-50"
            />
          </div>

          <div className="relative w-full md:w-64">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
              </svg>
            </div>
            <select className="w-full pl-11 pr-10 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none transition text-gray-700 bg-white appearance-none cursor-pointer">
              <option value="">Price Level</option>
              <option value="low">Low to High</option>
              <option value="high">High to Low</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="w-full flex flex-wrap items-center justify-center md:justify-start gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)} // নতুন ফাংশন কল
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
                activeTab === cat
                  ? "bg-red-600 text-white border-red-600 shadow-md"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50 hover:border-gray-300"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        
      </div>
    </div>
  );
}

export default function MenuHeader() {
  return (
    <Suspense fallback={<div className="text-center py-10">Loading categories...</div>}>
      <MenuHeaderContent />
    </Suspense>
  );
}