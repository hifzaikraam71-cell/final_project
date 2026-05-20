import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';
import api from '../api/axios';
import PageHeader from '../components/PageHeader';

const formatCurrency = (n) =>
  new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(n);

const Analytics = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get('/analytics').then((res) => setData(res.data));
  }, []);

  const analytics = data || {
    revenue: { labels: [], data: [] },
    growth: [],
    monthlyStats: [],
    activity: [],
  };

  const maxRevenue = Math.max(...(analytics.revenue?.data || [1]));

  return (
    <div>
      <PageHeader
        title="Analytics"
        subtitle="Revenue insights, growth metrics, and platform activity overview."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {(analytics.growth || []).map((g) => (
          <div
            key={g.label}
            className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition"
          >
            <p className="text-sm text-gray-500">{g.label}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-2xl font-bold text-gray-900">{g.value}</span>
              {g.change === 'up' ? (
                <TrendingUp className="w-5 h-5 text-emerald-500" />
              ) : (
                <TrendingDown className="w-5 h-5 text-red-500" />
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-6">
            <BarChart2 className="w-5 h-5 text-blue-600" />
            <h2 className="font-semibold text-gray-900">Revenue Overview</h2>
          </div>
          <div className="flex items-end justify-between gap-2 h-48">
            {(analytics.revenue?.data || []).map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div
                  className="w-full bg-blue-600 rounded-t-lg transition-all hover:bg-blue-700"
                  style={{ height: `${(val / maxRevenue) * 100}%`, minHeight: '8px' }}
                  title={formatCurrency(val)}
                />
                <span className="text-xs text-gray-500">{analytics.revenue.labels[i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Activity Graph</h2>
          <div className="flex items-end gap-1 h-40">
            {(analytics.activity || []).map((val, i) => (
              <div
                key={i}
                className="flex-1 bg-violet-500 rounded-t opacity-80 hover:opacity-100 transition"
                style={{ height: `${val}%` }}
              />
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-3">Last 12 months activity index</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Monthly Statistics</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500">
              <tr>
                <th className="text-left px-6 py-3 font-medium">Month</th>
                <th className="text-left px-6 py-3 font-medium">Members</th>
                <th className="text-left px-6 py-3 font-medium">Collections</th>
              </tr>
            </thead>
            <tbody>
              {(analytics.monthlyStats || []).map((row) => (
                <tr key={row.month} className="border-t border-gray-100 hover:bg-gray-50">
                  <td className="px-6 py-3 font-medium">{row.month}</td>
                  <td className="px-6 py-3">{row.members?.toLocaleString()}</td>
                  <td className="px-6 py-3">{formatCurrency(row.collections)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Analytics;



