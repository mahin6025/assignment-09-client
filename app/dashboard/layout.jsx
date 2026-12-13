import DashboardSidebar from "@/app/components/DashboardSidebar";
import MobileDashboardMenu from "@/app/components/MobileDashboardMenu"; // <-- নতুন কম্পোনেন্ট

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      
      {/* 
        ১. ডেস্কটপ সাইডবার কন্টেইনার:
        মোবাইলে hidden থাকবে, ডেস্কটপে (md:) flex হয়ে বামে দেখাবে।
      */}
      <div className="hidden md:flex w-64 flex-shrink-0 h-full border-r border-gray-200 bg-white">
        <DashboardSidebar />
      </div>

      {/* ২. মেইন কন্টেন্ট এরিয়া */}
      <main className="flex-1 h-full overflow-y-auto flex flex-col">
        
        {/* মোবাইল মেনু (শুধুমাত্র মোবাইলে দেখাবে, md:hidden) */}
        <MobileDashboardMenu />

        {/* পেজের মূল কন্টেন্ট */}
        <div className="max-w-6xl w-full mx-auto p-4 md:p-8 lg:p-10 flex-1">
          {children}
        </div>
      </main>
      
    </div>
  );
}