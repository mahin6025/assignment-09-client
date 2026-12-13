"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/app/lib/auth-client"; // <-- সেশন চেকের জন্য

export default function RecentMenu() {
  const [recentItems, setRecentItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  
  // সেশন ডাটা নেওয়া
  const { data: session, isPending } = authClient.useSession();

  useEffect(() => {
    const fetchRecentItems = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/menu-items`);
        if (res.ok) {
          const data = await res.json();
          setRecentItems(data.slice(0, 6)); 
        }
      } catch (error) {
        console.error("Failed to fetch recent items:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecentItems();
  }, []);

  // বাটনে ক্লিক করলে রিডাইরেক্ট করার ফাংশন
  const handleViewDetails = (id) => {
    if (isPending) return; // সেশন লোড হওয়া পর্যন্ত অপেক্ষা
    
    if (!session) {
      router.push("/signin"); // লগইন না থাকলে সাইন-ইন পেজে যাবে
    } else {
      router.push(`/menu/${id}`); // লগইন থাকলে ডিটেইলস পেজে যাবে
    }
  };

  if (loading) {
    return <div className="text-center py-20 text-gray-500">Loading recent items...</div>;
  }

  if (recentItems.length === 0) {
    return null; 
  }

  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
            Fresh From The Oven 🔥
          </h2>
          <p className="text-gray-600">
            Check out our latest additions to the menu!
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentItems.map((item) => (
            <div 
              key={item._id} 
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition duration-300 flex flex-col group"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                />
                <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-lg text-sm font-bold text-gray-800 shadow-md">
                  ${item.price}
                </div>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="text-xs font-bold text-red-600 uppercase tracking-wide mb-2">
                  {item.category}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-500 mb-6 line-clamp-2">
                  {item.description}
                </p>
                
                <div className="mt-auto">
                  {/* Link এর বদলে button ব্যবহার করে onClick */}
                  <button 
                    onClick={() => handleViewDetails(item._id)}
                    className="w-full text-center block bg-red-50 text-red-600 font-bold px-4 py-2.5 rounded-xl hover:bg-red-600 hover:text-white transition duration-300"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}