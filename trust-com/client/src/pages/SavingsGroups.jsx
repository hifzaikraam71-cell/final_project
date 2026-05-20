import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, DollarSign, MoreVertical, Eye, Plus } from 'lucide-react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';
import FilterTabs from '../components/FilterTabs';
import StatusBadge from '../components/StatusBadge';

const tabs = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Pending', value: 'pending' },
  { label: 'Paused', value: 'paused' },
];

const formatAmount = (n) =>
  new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(n);

const SavingsGroups = () => {
  const [groups, setGroups] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get('/savings-groups', { params: { search, status } })
      .then((res) => setGroups(res.data))
      .finally(() => setLoading(false));
  }, [search, status]);

  return (
    <div>
      <PageHeader
        title="Savings Groups"
        subtitle="Overview of all committee and savings circles on the platform."
      >
        <Link
          to="/create-committee"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Create Committee
        </Link>
      </PageHeader>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search groups..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-sm"
            />
          </div>
          <FilterTabs tabs={tabs} active={status} onChange={setStatus} />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading groups...</div>
      ) : groups.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
          <p className="text-gray-600 mb-4">No committees yet. Create your first one!</p>
          <Link
            to="/create-committee"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            Create Committee
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {groups.map((g) => (
            <div
              key={g.id || g._id}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow duration-200"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-gray-900 text-lg">{g.name}</h3>
                  <p className="text-sm text-gray-500 mt-0.5">Created by {g.creator}</p>
                </div>
                <StatusBadge status={g.status} />
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Users className="w-4 h-4 text-blue-600" />
                  <span>{g.members} members</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                  <span>{formatAmount(g.monthlyAmount)}/mo</span>
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-500">Collection progress</span>
                  <span className="font-semibold text-gray-900">{g.progress}%</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-blue-600 rounded-full transition-all"
                    style={{ width: `${g.progress}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  className="p-2 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition"
                >
                  <Eye className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SavingsGroups;



