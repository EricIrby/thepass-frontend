import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import InventoryTable from "@/components/inventory/InventoryTable";

export default async function InventoryPage() {
  const session = await auth();

  if (!session) {
    redirect('/login');
  }

  return (
    <MainLayout
      userName={session.user?.name}
      userEmail={session.user?.email}
    >
      <div className="max-w-7xl mx-auto">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Inventory Balances
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Real-time inventory levels across all departments
          </p>
        </div>

        {/* Inventory Table */}
        <InventoryTable />
      </div>
    </MainLayout>
  );
}
