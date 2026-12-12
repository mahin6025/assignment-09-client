"use client";

import { useState, useEffect } from "react";
import { authClient } from "@/app/lib/auth-client"; // তোমার পাথ অনুযায়ী চেক করে নিও

export default function Transactions() {
  const { data: session, isPending } = authClient.useSession();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isPending || !session) return;

    const fetchTransactions = async () => {
      try {
        // ১. Better Auth থেকে টোকেন নেওয়া
        const { data: tokenData } = await authClient.token();
        
        // ২. Express API-তে ডাটা ফেচ করা
        const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/payments`, {
  headers: { "Authorization": `Bearer ${tokenData?.token}` }
});

        if (res.ok) {
          const data = await res.json();
          setTransactions(data);
        }
      } catch (error) {
        console.error("Failed to fetch transactions:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, [session, isPending]);

  if (isPending || loading) {
    return <div className="text-center py-20">Loading transactions...</div>;
  }

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-gray-900">Transactions</h1>
        <p className="text-gray-600 mt-2">View all premium subscription payments made by vendors.</p>
      </div>

      {/* Main Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        {/* Card Header */}
        <div className="p-6 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-800">Payment History</h2>
          <span className="text-sm text-gray-500 font-medium">Total: {transactions.length}</span>
        </div>

        {/* Transactions Table (যখন ডাটা থাকবে) */}
        {transactions.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-sm text-gray-500 border-b border-gray-100">
                  <th className="p-4 font-semibold">Transaction ID</th>
                  <th className="p-4 font-semibold">Vendor</th>
                  <th className="p-4 font-semibold">Amount</th>
                  <th className="p-4 font-semibold">Date</th>
                  <th className="p-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((txn) => (
                  <tr key={txn._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                    <td className="p-4 text-gray-800 font-medium truncate max-w-[150px]">
                      {txn.sessionId}
                    </td>
                    <td className="p-4 text-gray-600">
                      {txn.customer_email}
                    </td>
                    <td className="p-4 font-semibold text-gray-900">$19.00</td>
                    <td className="p-4 text-gray-600">
                      {new Date(txn.payment_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="p-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-green-100 text-green-700">
                        {txn.payment_status || "Paid"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        ) : (
          
          /* Empty State (যখন কোনো ডাটা নেই) */
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No Transactions Yet</h3>
            <p className="text-gray-500 mb-6 max-w-sm mx-auto">
              When vendors subscribe to the premium plan, their transactions will automatically appear here.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}