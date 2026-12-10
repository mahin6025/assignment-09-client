"use client";

import { useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  // সেশন না থাকলে সাইন-ইন পেজে পাঠিয়ে দেওয়া
  useEffect(() => {
    if (!isPending && !session) {
      router.push("/signin");
    }
  }, [isPending, session, router]);

  if (isPending) return <div className="text-center py-20">Loading...</div>;
  if (!session) return null;

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Welcome back, <span className="text-red-600">{session.user.name}</span>!
        </h1>
        <p className="text-gray-600 mb-8">
          This is your dashboard. Here you can manage your orders, profile and settings.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-red-50 p-6 rounded-xl border border-red-100">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Role</h2>
            <p className="text-red-600 font-semibold uppercase">{session.user.role || "Customer"}</p>
          </div>
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-2">Email</h2>
            <p className="text-gray-600">{session.user.email}</p>
          </div>
        </div>

      </div>
    </div>
  );
}