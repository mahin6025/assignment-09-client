"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/app/lib/auth-client"; 
import MenuHeader from "@/app/components/MenuHeader";

function MenuContent() {
  const [allMenuItems, setAllMenuItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const searchParams = useSearchParams();
  const categoryQuery = searchParams.get("category");
  const sortQuery = searchParams.get("sort");

  // সেশন ডাটা নেওয়া
  const { data: session } = authClient.useSession();
  const userRole = session?.user?.role;

  // ১. ডাটা ফেচ করা
  useEffect(() => {
    const fetchMenuItems = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/menu-items`);
        if (res.ok) {
          const data = await res.json();
          setAllMenuItems(data);
          setFilteredItems(data); 
        }
      } catch (error) {
        console.error("Failed to fetch menu items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenuItems();
  }, []);

  // ২. ক্যাটাগরি ফিল্টার এবং প্রাইস সর্টিং
  useEffect(() => {
    let result = [...allMenuItems];

    // ক্যাটাগরি ফিল্টার
    if (categoryQuery) {
      result = result.filter((item) => {
        if (!item.category) return false;
        const dbCategory = item.category.trim().toLowerCase().replace(/ /g, "-").replace(/&/g, "and");
        const urlCategory = categoryQuery.trim().toLowerCase();
        return dbCategory === urlCategory;
      });
    }

    // প্রাইস সর্টিং
    if (sortQuery === "low") {
      result.sort((a, b) => a.price - b.price); 
    } else if (sortQuery === "high") {
      result.sort((a, b) => b.price - a.price); 
    }

    setFilteredItems(result);
  }, [categoryQuery, sortQuery, allMenuItems.length]); // <-- allMenuItems এর বদলে allMenuItems.length ব্যবহার করা হলো

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading menu...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
      
      {/* Pizza Cards Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div 
              key={item._id} 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition duration-300 flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 w-full">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover" 
                />
                <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-md text-sm font-bold text-gray-800 shadow-sm">
                  ${item.price}
                </div>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-grow">
                <div className="text-xs font-bold text-red-600 uppercase tracking-wide mb-2">
                  {item.category}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 mb-4 line-clamp-2">
                  {item.description}
                </p>
                
                {/* Vendor & Button */}
                <div className="mt-auto flex items-center justify-between">
                  <span className="text-xs text-gray-400">
                    By {item.vendorName || "Vendor"}
                  </span>
                  
                  <Link 
                    href={`/menu/${item._id}`}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-red-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        
        /* Empty State */
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center flex flex-col items-center justify-center">
          <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Menu Items Found</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            There are currently no items in this category. Please check back later!
          </p>
        </div>
      )}

    </div>
  );
}

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-gray-50 pb-12">
      <MenuHeader />
      <Suspense fallback={<div className="text-center py-20">Loading menu...</div>}>
        <MenuContent />
      </Suspense>
    </main>
  );
}