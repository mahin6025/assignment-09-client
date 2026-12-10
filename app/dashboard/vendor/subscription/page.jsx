"use client";

export default function VendorSubscription() {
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
        <div className="bg-white p-6 rounded-xl shadow-sm border-2 border-red-500 relative">
          <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">RECOMMENDED</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">Premium</h2>
          <p className="text-gray-500 text-sm mb-4">Boost your sales and get featured.</p>
          <p className="text-3xl font-extrabold text-gray-900 mb-6">$19<span className="text-sm text-gray-500 font-normal">/month</span></p>
          <button className="w-full bg-red-600 text-white font-bold py-2 rounded-lg hover:bg-red-700 transition">
            Upgrade Now
          </button>
        </div>
      </div>
    </div>
  );
}