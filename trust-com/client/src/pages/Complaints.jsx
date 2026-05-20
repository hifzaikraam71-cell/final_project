import { useEffect, useState } from 'react';
import { ClipboardList, AlertTriangle, CheckCircle, Download } from 'lucide-react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import FilterTabs from '../components/FilterTabs';

const statusTabs = [
  { label: 'All', value: 'all' },
  { label: 'Open', value: 'open' },
  { label: 'Resolved', value: 'resolved' },
  { label: 'Ignored', value: 'ignored' },
];

const priorityTabs = [
  { label: 'High', value: 'high' },
  { label: 'Medium', value: 'medium' },
  { label: 'Low', value: 'low' },
];

const Complaints = () => {
  const [stats, setStats] = useState({ open: 0, resolved: 0, highPriority: 0, complaints: [] });
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('high');

  useEffect(() => {
    api.get('/complaints').then((res) => setStats(res.data));
  }, []);

  return (
    <div>
      <PageHeader title="Complaints & Reports" subtitle="Manage platform complaints and reports">
        <button
          type="button"
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
        >
          <Download className="w-4 h-4" />
          Export Reports
        </button>
        <button
          type="button"
          className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-sm"
        >
          View Complaints
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard title="Open Complaints" value={stats.open} icon={AlertTriangle} color="bg-amber-500" />
        <StatCard title="Resolved Cases" value={stats.resolved} icon={CheckCircle} color="bg-emerald-600" />
        <StatCard title="High Priority" value={stats.highPriority} icon={AlertTriangle} color="bg-red-500" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Status</p>
          <FilterTabs tabs={statusTabs} active={statusFilter} onChange={setStatusFilter} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-700 mb-2">Priority</p>
          <FilterTabs tabs={priorityTabs} active={priorityFilter} onChange={setPriorityFilter} />
        </div>
      </div>

      <div className="border-2 border-dashed border-gray-200 rounded-2xl bg-white p-16 text-center">
        <div className="w-14 h-14 rounded-xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
          <ClipboardList className="w-7 h-7 text-gray-400" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900">No complaints found</h3>
        <p className="text-gray-500 text-sm mt-2">
          Complaints submitted by members will be listed here for review.
        </p>
      </div>
    </div>
  );
};

export default Complaints;



