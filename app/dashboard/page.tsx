import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";
import Link from "next/link";
import ProductsByCategoryChart from "@/components/dashboard/ProductsByCategoryChart";
import InventoryByDepartmentChart from "@/components/dashboard/InventoryByDepartmentChart";

export default async function DashboardPage() {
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
            Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome back, {session.user?.name || session.user?.email}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Total Products
              </h3>
              <span className="text-2xl">📦</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              -
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
              Coming soon
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Inventory Items
              </h3>
              <span className="text-2xl">📋</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              -
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
              Coming soon
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
                Active Departments
              </h3>
              <span className="text-2xl">🏢</span>
            </div>
            <p className="text-3xl font-bold text-gray-900 dark:text-white">
              {session.user?.companies?.length || 0}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">
              {session.user?.companies?.join(', ') || 'None'}
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Link
              href="/products"
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <div className="text-center">
                <span className="text-4xl mb-3 block">📦</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  View Products
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Browse catalog
                </p>
              </div>
            </Link>

            <Link
              href="/inventory"
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <div className="text-center">
                <span className="text-4xl mb-3 block">📋</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Check Inventory
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  View balances
                </p>
              </div>
            </Link>

            <Link
              href="/reports"
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-md transition-shadow"
            >
              <div className="text-center">
                <span className="text-4xl mb-3 block">📈</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  View Reports
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Analytics
                </p>
              </div>
            </Link>

            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg shadow p-6 opacity-50">
              <div className="text-center">
                <span className="text-4xl mb-3 block">⚙️</span>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                  Settings
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Coming soon
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Charts */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Products by Category
            </h2>
            <ProductsByCategoryChart />
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Inventory Value by Department
            </h2>
            <InventoryByDepartmentChart />
          </div>
        </div>

        {/* User Info */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Your Profile
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                Account Details
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="font-medium text-gray-700 dark:text-gray-300 w-24">
                    Name:
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {session.user?.name || 'Not set'}
                  </span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 dark:text-gray-300 w-24">
                    Email:
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {session.user?.email}
                  </span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-3">
                Access & Permissions
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex">
                  <span className="font-medium text-gray-700 dark:text-gray-300 w-24">
                    Roles:
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {session.user?.roles?.join(', ') || 'None'}
                  </span>
                </div>
                <div className="flex">
                  <span className="font-medium text-gray-700 dark:text-gray-300 w-24">
                    Companies:
                  </span>
                  <span className="text-gray-600 dark:text-gray-400">
                    {session.user?.companies?.join(', ') || 'None'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
