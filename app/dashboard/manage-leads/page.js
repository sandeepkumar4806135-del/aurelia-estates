'use client';

import { useState } from 'react';
import DashboardSidebar from '@/src/components/DashboardSidebar';

const initialLeads = [
  { id: 1, name: 'Emily Johnson', email: 'emily@example.com', phone: '+1 (555) 111-2222', property: 'Modern Luxury Villa', date: '2026-06-28', status: 'Confirmed' },
  { id: 2, name: 'Michael Chen', email: 'michael@example.com', phone: '+1 (555) 222-3333', property: 'Penthouse Suite — Downtown Skyline', date: '2026-06-27', status: 'Pending' },
  { id: 3, name: 'Sophia Martinez', email: 'sophia@example.com', phone: '+1 (555) 333-4444', property: 'Beachfront Villa — Private Access', date: '2026-06-26', status: 'Pending' },
  { id: 4, name: 'James Wilson', email: 'james@example.com', phone: '+1 (555) 444-5555', property: 'Contemporary Hillside Estate', date: '2026-06-25', status: 'Confirmed' },
  { id: 5, name: 'Olivia Brown', email: 'olivia@example.com', phone: '+1 (555) 555-6666', property: 'Mediterranean-Style Mansion', date: '2026-06-24', status: 'Pending' },
  { id: 6, name: 'William Davis', email: 'william@example.com', phone: '+1 (555) 666-7777', property: 'Luxury Condo — Marina View', date: '2026-06-23', status: 'Confirmed' },
];

export default function ManageLeadsPage() {
  const [leads, setLeads] = useState(initialLeads);
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleStatus = (id) => {
    setLeads((prev) =>
      prev.map((lead) =>
        lead.id === id
          ? { ...lead, status: lead.status === 'Pending' ? 'Confirmed' : 'Pending' }
          : lead
      )
    );
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesFilter = statusFilter === 'All' || lead.status === statusFilter;
    const matchesSearch =
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.property.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-16 lg:pt-20 min-h-screen bg-dark-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        <div className="flex gap-8">
          <DashboardSidebar />

          <div className="flex-1 min-w-0">
            <div className="mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-dark-900">Manage Leads</h1>
              <p className="text-dark-500 mt-1">
                View and manage all booked agent visit requests.
              </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-6">
              <div className="flex-1">
                <div className="relative">
                  <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-dark-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by name or property..."
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-dark-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex gap-2">
                {['All', 'Pending', 'Confirmed'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setStatusFilter(filter)}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                      statusFilter === filter
                        ? 'bg-amber-500 text-white shadow-sm'
                        : 'bg-white border border-dark-200 text-dark-600 hover:bg-dark-50'
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            {/* Leads Table */}
            <div className="bg-white rounded-xl border border-dark-200 shadow-sm overflow-hidden">
              {filteredLeads.length === 0 ? (
                <div className="text-center py-16">
                  <svg className="w-12 h-12 mx-auto text-dark-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-dark-500 font-medium">No leads found</p>
                  <p className="text-dark-400 text-sm mt-1">Try adjusting your search or filter.</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-dark-50 text-dark-500 text-xs uppercase tracking-wider">
                        <th className="text-left px-6 py-3 font-semibold">Customer</th>
                        <th className="text-left px-6 py-3 font-semibold hidden sm:table-cell">Contact</th>
                        <th className="text-left px-6 py-3 font-semibold">Property</th>
                        <th className="text-left px-6 py-3 font-semibold hidden md:table-cell">Date</th>
                        <th className="text-left px-6 py-3 font-semibold">Status</th>
                        <th className="text-right px-6 py-3 font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dark-100">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-dark-50 transition-colors">
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-medium text-dark-900">{lead.name}</p>
                              <p className="text-dark-400 text-xs sm:hidden">{lead.email}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-dark-600 hidden sm:table-cell">
                            <div>
                              <p>{lead.email}</p>
                              <p className="text-dark-400 text-xs">{lead.phone}</p>
                            </div>
                          </td>
                          <td className="px-6 py-4 text-dark-600 max-w-[200px] truncate">
                            {lead.property}
                          </td>
                          <td className="px-6 py-4 text-dark-500 hidden md:table-cell">
                            {lead.date}
                          </td>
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
                          <td className="px-6 py-4 text-right">
                            <button
                              onClick={() => toggleStatus(lead.id)}
                              className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                                lead.status === 'Pending'
                                  ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                                  : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                              }`}
                            >
                              {lead.status === 'Pending' ? 'Confirm' : 'Revert'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Summary */}
            <div className="mt-4 text-sm text-dark-400">
              Showing {filteredLeads.length} of {leads.length} total leads
              {' · '}
              <span className="text-emerald-600 font-medium">
                {leads.filter((l) => l.status === 'Confirmed').length} Confirmed
              </span>
              {' · '}
              <span className="text-amber-600 font-medium">
                {leads.filter((l) => l.status === 'Pending').length} Pending
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}