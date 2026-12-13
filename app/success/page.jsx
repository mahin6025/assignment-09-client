import { Suspense } from "react";
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { stripe } from '@/app/lib/stripe';
import { checkoutVerify } from '@/app/lib/payment';
import { auth } from "../lib/auth";
import { headers } from "next/headers";
import RefreshSession from "../components/RefreshSession";
export const dynamic = "force-dynamic"
// SuccessContent নামে আলাদা কম্পোনেন্ট (যেখানে ডাইনামিক ডাটা আছে)
async function SuccessContent({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    throw new Error('Please provide a valid session_id (`cs_test_...`)');
  }

  const {
    status,
    customer_email,
    metadata,
    payment_intent,
    payment_status,
  } = await stripe.checkout.sessions.retrieve(session_id, {
    expand: ['line_items', 'payment_intent'],
  });

  if (status === 'open') {
    return redirect('/');
  }

  if (status === 'complete' && payment_status === 'paid') {
    const result = await checkoutVerify(session_id);
    const session = await auth.api.getSession({
  headers:await headers(),
  query:{
    disableCookieCache:true
  }
})
console.log(session)

    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <RefreshSession/>
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center">
          
          {/* Success Icon */}
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-10 w-10 text-green-600"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          {/* Title */}
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            Payment Successful!
          </h1>
          
          {/* Subtitle */}
          <p className="text-gray-600 mb-6">
            Thank you for your purchase, <span className="font-semibold text-gray-800">{customer_email}</span>!
          </p>

          {/* Details Card */}
          <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left space-y-2 border border-gray-100">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status:</span>
              <span className="font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-md">Paid</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Session ID:</span>
              <span className="font-medium text-gray-800 truncate max-w-[150px]">{session_id}</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Confirmation email sent to:</span>
            </div>
            <div className="text-sm font-medium text-gray-800 text-right">
              <a href={`mailto:${customer_email}`} className="hover:text-red-600 underline">
                {customer_email}
              </a>
            </div>
          </div>

          {/* Button */}
          <Link
            href="/dashboard/vendor/subscription"
            className="w-full inline-block bg-red-600 text-white font-bold py-3 rounded-xl hover:bg-red-700 transition shadow-md"
          >
            Go to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // পেমেন্ট না হলে বা অন্য কোনো সমস্যা হলে
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-red-600">Payment Verification Failed</h1>
        <Link href="/" className="text-gray-600 underline mt-4 block">
          Return to Home
        </Link>
      </div>
    </div>
  );
}

// মূল এক্সপোর্ট যেখানে Suspense দিয়ে র‍্যাপ করা হয়েছে
export default function Success({ searchParams }) {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Verifying payment...</div>}>
      <SuccessContent searchParams={searchParams} />
    </Suspense>
  );
}