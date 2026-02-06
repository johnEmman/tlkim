export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-6">
      {/* Page Header */}
      <header className="mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Overview of system activity and reports
        </p>
      </header>

      {/* Dashboard Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Daily Tasks */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Daily Tasks
          </h2>
          <p className="mt-2 text-lg font-semibold text-gray-900">
            Today’s Submissions
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Tasks submitted by promotors today.
          </p>
        </div>

        {/* Weekly Tasks */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Weekly Tasks
          </h2>
          <p className="mt-2 text-lg font-semibold text-gray-900">
            Weekly Performance
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Summary of weekly task completion.
          </p>
        </div>

        {/* Sell Out */}
        <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition">
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Sell Out
          </h2>
          <p className="mt-2 text-lg font-semibold text-gray-900">
            Sales Reports
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Consolidated sell-out data.
          </p>
        </div>
      </section>
    </main>
  );
}
