import DashboardSidebar from "@/app/components/DashboardSidebar";
import MobileDashboardMenu from "@/app/components/MobileDashboardMenu";

export default function DashboardLayout({ children }) {
  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">
      <div className="hidden md:flex w-64 flex-shrink-0 h-full border-r border-gray-200 bg-white">
        <DashboardSidebar />
      </div>

      <main className="flex-1 h-full overflow-y-auto overflow-x-hidden flex flex-col">
        <MobileDashboardMenu />

        <div className="max-w-6xl w-full mx-auto p-4 md:p-8 lg:p-10 flex-1">
          {children}
        </div>
      </main>
    </div>
  );
}