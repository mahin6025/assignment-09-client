"use client";

import { useEffect } from "react";
import { authClient } from "@/app/lib/auth-client"; // তোমার পাথ অনুযায়ী চেক করে নিও


export default function VendorSubscription() {
  const { data: session, isPending, refetch } = authClient.useSession();

  // পেমেন্ট সফল হয়ে ফিরে আসার পর সেশন রিফ্রেশ করা (যাতে premium: true পাওয়া যায়)
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.search.includes("success=true")) {
      refetch();
    }
  }, [refetch]);

  // সেশন লোড হওয়ার সময় কিছুই দেখাবে না (বা লোডিং দেখাতে পারো)
  if (isPending) {
    return <div className="text-center py-20">Loading subscription details...</div>;
  }

  const isPremium = session?.user?.premium === true;

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Subscription Plan</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {/* Free Plan */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Basic (Free)</h2>
          <p className="text-gray-500 text-sm mb-4">Standard features for new vendors.</p>
          <p className="text-3xl font-extrabold text-gray-900 mb-6">$0<span className="text-sm text-gray-500 font-normal">/month</span></p>
          <button className="w-full border border-gray-300 text-gray-700 font-bold py-2 rounded-lg bg-gray-50 cursor-not-allowed">
            Current Plan
          </button>
        </div>

        {/* Premium Plan */}
        <div className={`bg-white p-6 rounded-xl shadow-sm relative ${isPremium ? 'border border-gray-200' : 'border-2 border-red-500'}`}>
          
          {/* RECOMMENDED ট্যাগ - শুধু প্রিমিয়াম না হলে দেখাবে */}
          {!isPremium && (
            <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              RECOMMENDED
            </div>
          )}

          <h2 className="text-xl font-bold text-gray-800 mb-2">Premium</h2>
          <p className="text-gray-500 text-sm mb-4">Boost your sales and get featured.</p>
          <p className="text-3xl font-extrabold text-gray-900 mb-6">$19<span className="text-sm text-gray-500 font-normal">/month</span></p>

          {/* এখানে তোমার আগের <form> স্ট্রাকচার হুবহু রাখা হয়েছে */}
          <form action="/api/checkout_sessions" method="POST">
            <section>
              <button
                type="submit"
                role="link"
                disabled={isPremium} // প্রিমিয়াম হলে বাটন ডিজেবল হবে
                className={`w-full font-bold py-2 rounded-lg transition ${
                  isPremium
                    ? "bg-green-100 text-green-700 cursor-not-allowed"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                {isPremium ? "You are Premium" : "Upgrade Now"}
              </button>
            </section>
          </form>
        </div>
      </div>
    </div>
  );
}