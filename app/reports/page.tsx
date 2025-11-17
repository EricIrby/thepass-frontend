import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MainLayout from "@/components/layout/MainLayout";

export default async function ReportsPage() {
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
            Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Analytics and business insights
          </p>
        </div>

        {/* Coming Soon Card */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-12 text-center">
          <div className="text-6xl mb-6">📈</div>
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
            Reports Module Coming Soon
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            This page will provide analytics, charts, and business intelligence reports.
          </p>
          <div className="inline-block bg-gray-100 dark:bg-gray-700 rounded-lg px-6 py-3">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              <strong>Status:</strong> Not included in MVP scope
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
