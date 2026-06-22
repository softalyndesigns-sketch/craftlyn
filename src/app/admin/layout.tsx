import { getSession } from "@/lib/auth";
import { getAdminBadges } from "@/lib/admin-stats";
import { AdminSidebar } from "@/components/admin/sidebar";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session) {
    return <>{children}</>;
  }

  const badges = await getAdminBadges();

  return (
    <div className="flex min-h-screen bg-[#f1f5f9]">
      <AdminSidebar adminName={session.name} badges={badges} />
      <main className="flex-1 overflow-auto">
        <div className="p-4 pt-16 sm:p-6 lg:p-8">{children}</div>
      </main>
    </div>
  );
}
