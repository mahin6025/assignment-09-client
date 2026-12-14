"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link"; 
import { authClient } from "@/app/lib/auth-client";
import toast from "react-hot-toast";

// useParams ব্যবহার করার জন্য আলাদা কম্পোনেন্ট
function MenuItemContent() {
  const { id } = useParams();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ১. নির্দিষ্ট পিৎজার ডিটেইলস ফেচ করা
  useEffect(() => {
    const fetchItemDetails = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/menu-items/${id}`);
        if (res.ok) {
          const data = await res.json();
          setItem(data);
        } else {
          console.error("Menu item not found");
        }
      } catch (error) {
        console.error("Failed to fetch item details:", error);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchItemDetails();
  }, [id]);

  // ২. ইউজার লগইন না থাকলে সাইন-ইন পেজে পাঠানো এবং ভেন্ডর/অ্যাডমিনকে ব্লক করা
  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.push("/signin");
      } else {
        const role = session.user.role;
        // ভেন্ডর বা অ্যাডমিন হলে পেজে ঢুকতে পারবে না
        if (role === "vendor" || role === "admin") {
          toast.error("You are not allowed to place orders. Please use a customer account.");
          router.push("/menu");
        }
      }
    }
  }, [session, isPending, router]);

  // ৩. অর্ডার প্লেস করার ফাংশন
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!session) {
      toast.error("Please sign in to place an order.");
      router.push("/signin");
      return;
    }

    setSubmitting(true);

    const toastId = toast.loading("Placing your order...");

    try {
      const { data: tokenData } = await authClient.token();
      
      const orderData = {
        items: [{ 
          id: item._id, 
          name: item.name, 
          price: item.price, 
          quantity: 1 
        }],
        totalAmount: item.price,
        vendorEmail: item.vendorEmail,
        deliveryDate: e.target.deliveryDate.value,
        deliveryAddress: e.target.deliveryAddress.value,
        specialInstructions: e.target.specialInstructions.value,
      };

      const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${tokenData?.token}`,
        },
        body: JSON.stringify(orderData),
      });

      if (res.ok) {
        toast.success("Order placed successfully!", { id: toastId });
        router.push("/dashboard/customer/orders"); 
      } else {
        toast.error("Failed to place order.", { id: toastId });
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!", { id: toastId });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading || isPending) return <div className="text-center py-20 min-h-screen">Loading details...</div>;
  if (!item) return <div className="text-center py-20 min-h-screen">Item not found</div>;

  // সেশন না থাকলে বা ভেন্ডর/অ্যাডমিন হলে পেজ রেন্ডার হবে না
  if (!session || session.user.role === "vendor" || session.user.role === "admin") return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      
      {/* Back to Menu Button */}
      <div className="max-w-5xl mx-auto mb-4">
        <Link 
          href="/menu" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-red-600 font-semibold transition"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Menu
        </Link>
      </div>

      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden flex flex-col md:flex-row">
        
        {/* Left Side: Image */}
        <div className="w-full md:w-1/2 h-72 md:h-auto relative">
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover" 
          />
        </div>

        {/* Right Side: Details & Form */}
        <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
          
          <div className="text-sm text-red-600 font-bold uppercase tracking-wide mb-2">
            {item.category}
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
            {item.name}
          </h1>
          <p className="text-gray-500 mb-6 leading-relaxed">
            {item.description}
          </p>
          
          <div className="text-3xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-6">
            ${item.price}
          </div>

          {/* Order Form */}
          <form onSubmit={handlePlaceOrder} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Date</label>
              <input 
                type="date" 
                name="deliveryDate"
                required 
                min={new Date().toISOString().split("T")[0]} 
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
              <input 
                type="text" 
                name="deliveryAddress"
                placeholder="Street, apartment, city" 
                required 
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none" 
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Special Instructions (Optional)</label>
              <textarea 
                name="specialInstructions"
                rows="2" 
                placeholder="Extra crispy, please..." 
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={submitting}
              className="w-full bg-[#CC0000] text-white font-bold py-3.5 rounded-xl hover:bg-red-700 transition duration-300 disabled:opacity-70 mt-4 shadow-md"
            >
              {submitting ? "Placing Order..." : `Place Order - $${item.price}`}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}

// মূল এক্সপোর্ট
export default function MenuItemDetails() {
  return (
    <Suspense fallback={<div className="text-center py-20 min-h-screen">Loading details...</div>}>
      <MenuItemContent />
    </Suspense>
  );
}