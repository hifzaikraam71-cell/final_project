import { useEffect, useState } from 'react';
import { ShieldCheck, Clock, CheckCircle, XCircle } from 'lucide-react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import FilterTabs from '../components/FilterTabs';

const filterTabs = [
  { label: 'All', value: 'all' },
  { label: 'Pending', value: 'pending' },
  { label: 'Approved', value: 'approved' },
  { label: 'Rejected', value: 'rejected' },
];

const Verification = () => {
  const [stats, setStats] = useState({ total: 0, pending: 0, approved: 0, rejected: 0, requests: [] });
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    api.get('/verification').then((res) => setStats(res.data));
  }, []);

  const filtered =
    filter === 'all' ? stats.requests : stats.requests.filter((r) => r.status === filter);

  return (
    <div>
      <PageHeader
        title="Verification Center"
        subtitle="Review and manage user verification requests"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <StatCard title="Total Requests" value={stats.total} icon={ShieldCheck} color="bg-blue-600" />
        <StatCard title="Pending" value={stats.pending} icon={Clock} color="bg-amber-500" />
        <StatCard title="Approved" value={stats.approved} icon={CheckCircle} color="bg-emerald-600" />
        <StatCard title="Rejected" value={stats.rejected} icon={XCircle} color="bg-red-500" />
      </div>

      <div className="mb-6">
        <FilterTabs tabs={filterTabs} active={filter} onChange={setFilter} />
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-16 text-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
            <ShieldCheck className="w-8 h-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">No verification requests available</h3>
          <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto">
            When members submit identity documents, they will appear here for review.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
          <p className="text-gray-500 text-sm">{filtered.length} request(s) found</p>
        </div>
      )}
    </div>
  );
};

export default Verification;



