import DashboardSidebar from "@/app/components/DashboardSidebar";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      
      {/* 
        সাইডবার কন্টেইনার: 
        মোবাইলে hidden থাকবে, ডেস্কটপে (md:) flex হয়ে বামে দেখাবে।
      */}
      <div className="hidden md:flex w-64 flex-shrink-0 h-full border-r border-gray-200 bg-white">
        <DashboardSidebar />
      </div>

      {/* মেইন কন্টেন্ট */}
      <main className="flex-1 h-full overflow-y-auto">
        <div className="max-w-6xl w-full mx-auto p-4 md:p-8 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}