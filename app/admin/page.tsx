import { Suspense } from "react";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/admin-auth";
import { getAllMountains } from "@/lib/store";
import { AdminDashboard } from "@/components/admin-dashboard";

export const metadata: Metadata = {
  title: "Admin CMS",
  description:
    "Panel pengelola konten 7 Summits Indonesia: data gunung, zona elevasi, koordinat kamera 3D, dan kuis.",
};

async function AdminLoader() {
  const session = await getAdminSession();
  const mountains = session.authenticated ? await getAllMountains(true) : [];
  return (
    <AdminDashboard
      initialAuthenticated={session.authenticated}
      initialEmail={session.email}
      initialMountains={mountains}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-surface text-on-surface">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
            Memeriksa sesi Admin CMS...
          </p>
        </div>
      }
    >
      <AdminLoader />
    </Suspense>
  );
}
