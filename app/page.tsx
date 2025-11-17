export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
              BLKSHP OS
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
              Hospitality Management Platform - MVP
            </p>
            <a
              href="/login"
              className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
            >
              Sign In
            </a>
          </div>

          {/* Status Card */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              🚀 MVP Development Status
            </h2>

            <div className="space-y-4">
              <StatusItem
                title="Next.js Frontend"
                status="Running"
                color="green"
              />
              <StatusItem
                title="Frappe API Client"
                status="Ready"
                color="green"
              />
              <StatusItem
                title="Authentication"
                status="Ready"
                color="green"
              />
              <StatusItem
                title="Products Module"
                status="Ready"
                color="green"
              />
              <StatusItem
                title="Inventory Module"
                status="Ready"
                color="green"
              />
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid md:grid-cols-2 gap-6">
            <InfoCard
              title="Week 1-2 Progress"
              items={[
                "✅ Initialize Next.js project",
                "✅ Create Frappe API client",
                "✅ Set up NextAuth.js",
                "✅ Create login page",
              ]}
            />
            <InfoCard
              title="Tech Stack"
              items={[
                "Next.js 14 (App Router)",
                "TypeScript",
                "Tailwind CSS",
                "Frappe Backend APIs",
              ]}
            />
          </div>

          {/* Next Steps */}
          <div className="mt-8 bg-blue-50 dark:bg-blue-900/20 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-3">
              📋 Next Steps
            </h3>
            <ol className="list-decimal list-inside space-y-2 text-blue-800 dark:text-blue-200">
              <li>Build navigation shell</li>
              <li>Create dashboard skeleton</li>
              <li>Build products list page</li>
              <li>Build inventory balance view</li>
              <li>Internal demo preparation</li>
            </ol>
          </div>

          {/* Footer */}
          <div className="mt-12 text-center text-gray-500 dark:text-gray-400">
            <p>MVP Timeline: 2-3 months | Internal Validation Only</p>
            <p className="text-sm mt-2">
              Phase 2: FastAPI Full Platform (After company approval)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusItem({
  title,
  status,
  color,
}: {
  title: string;
  status: string;
  color: "green" | "yellow" | "red";
}) {
  const colorClasses = {
    green: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
    yellow: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
    red: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
  };

  return (
    <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
      <span className="font-medium text-gray-700 dark:text-gray-300">{title}</span>
      <span className={`px-3 py-1 rounded-full text-sm font-medium ${colorClasses[color]}`}>
        {status}
      </span>
    </div>
  );
}

function InfoCard({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        {title}
      </h3>
      <ul className="space-y-2">
        {items.map((item, index) => (
          <li key={index} className="text-gray-600 dark:text-gray-300">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
