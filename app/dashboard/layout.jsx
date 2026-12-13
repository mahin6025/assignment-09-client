import dns from 'node:dns';
dns.setServers(['8.8.8.8', '8.8.4.4']);
import DashboardSidebar from "@/app/components/DashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex h-screen w-full bg-gray-50 overflow-hidden">
      {/* সাইডবার কন্টেইনার - ফিক্সড উইডথ ও হাইট */}
      <div className="w-64 flex-shrink-0 h-full border-r border-gray-200 bg-white">
        <DashboardSidebar />
      </div>

      {/* মেইন কন্টেন্ট */}
      <main className="flex-1 h-full overflow-y-auto">
        {/* max-w-6xl এবং mx-auto এর মাধ্যমে ডান-বামে স্পেস নিশ্চিত করা হলো */}
        <div className="max-w-6xl w-full mx-auto p-6 md:p-8 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}