"use client";

import { useEffect } from "react";
import { authClient } from "@/app/lib/auth-client";
import { useRouter } from "next/navigation";

export default function DashboardRedirect() {
  const { data: session, isPending } = authClient.useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isPending) {
      if (!session) {
        router.push("/signin");
      } else {
        const role = session.user.role || "customer";
        if (role === "vendor") router.push("/dashboard/vendor");
        else if (role === "admin") router.push("/dashboard/admin");
        else router.push("/dashboard/customer");
      }
    }
  }, [session, isPending, router]);

  return <div className="flex items-center justify-center min-h-screen">Redirecting to your dashboard...</div>;
}