import DashboardSidebar from '@/src/components/DashboardSidebar';
import Link from 'next/link';

const metrics = [
  {
    label: 'Total Listings',
    value: '24',
    change: '+3 this month',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    color: 'bg-amber-500',
  },
  {
    label: 'Open Leads',
    value: '12',
    change: '5 pending response',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    color: 'bg-emerald-500',
  },
  {
    label: 'Confirmed Visits',
    value: '7',
    change: '2 upcoming this week',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    color: 'bg-blue-500',
  },
  {
    label: 'Conversion Rate',
    value: '68%',
    change: '+12% this quarter',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    color: 'bg-purple-500',
  },
];

const recentLeads = [
  { name: 'Emily Johnson', property: 'Modern Luxury Villa', date: '2026-06-28', status: 'Confirmed' },
  { name: 'Michael Chen', property: 'Penthouse Suite', date: '2026-06-27', status: 'Pending' },
  { name: 'Sophia Martinez', property: 'Beachfront Villa', date: '2026-06-26', status: 'Pending' },
  { name: 'James Wilson', property: 'Contemporary Hillside Estate', date: '2026-06-25', status: 'Confirmed' },
];

export default function DashboardPage() {
  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-dark-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="flex gap-8">
          <DashboardSidebar />

          <div className="flex-1 min-w-0">
            {/* Page Header */}
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-dark-900">Dashboard</h1>
              <p className="text-dark-500 mt-1">
                Welcome back! Here's an overview of your property portfolio.
              </p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-white rounded-xl border border-dark-200 p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-dark-500 text-sm font-medium">{metric.label}</span>
                    <div className={`w-10 h-10 rounded-lg ${metric.color} bg-opacity-10 flex items-center justify-center ${metric.color.replace('bg-', 'text-')}`}>
                      {metric.icon}
                    </div>
                  </div>
                  <p className="text-2xl font-bold text-dark-900">{metric.value}</p>
                  <p className="text-xs text-dark-400 mt-1">{metric.change}</p>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-dark-200 p-6 shadow-sm mb-8">
              <h2 className="text-lg font-semibold text-dark-900 mb-4">Quick Actions</h2>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard/add-property"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-amber-500 text-white text-sm font-semibold hover:bg-amber-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add New Property
                </Link>
                <Link
                  href="/dashboard/manage-leads"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-dark-200 text-dark-700 text-sm font-semibold hover:bg-dark-50 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                  View All Leads
                </Link>
              </div>
            </div>

            {/* Recent Leads Table */}
            <div className="bg-white rounded-xl border border-dark-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-dark-200">
                <h2 className="text-lg font-semibold text-dark-900">Recent Leads</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-dark-50 text-dark-500 text-xs uppercase tracking-wider">
                      <th className="text-left px-6 py-3 font-semibold">Customer</th>
                      <th className="text-left px-6 py-3 font-semibold">Property</th>
                      <th className="text-left px-6 py-3 font-semibold">Date</th>
                      <th className="text-left px-6 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-100">
                    {recentLeads.map((lead, i) => (
                      <tr key={i} className="hover:bg-dark-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-dark-900">{lead.name}</td>
                        <td className="px-6 py-4 text-dark-600">{lead.property}</td>
                        <td className="px-6 py-4 text-dark-500">{lead.date}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                              lead.status === 'Confirmed'
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-amber-100 text-amber-700'
                            }`}
                          >
                            {lead.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}