import { useState } from 'react';
import { Search, Filter, MoreVertical, Edit, Trash2 } from 'lucide-react';
import clsx from 'clsx';

const Users = () => {
  const [filter, setFilter] = useState('All');

  const dummyUsers = [
    { id: 1, name: 'Alice Freeman', email: 'alice@example.com', status: 'Active', trustScore: 92, joinDate: '2026-01-12' },
    { id: 2, name: 'Bob Smith', email: 'bob@example.com', status: 'Pending', trustScore: 45, joinDate: '2026-05-18' },
    { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', status: 'Suspended', trustScore: 12, joinDate: '2025-11-05' },
    { id: 4, name: 'Diana Prince', email: 'diana@example.com', status: 'Active', trustScore: 88, joinDate: '2026-02-22' },
    { id: 5, name: 'Evan Wright', email: 'evan@example.com', status: 'Active', trustScore: 76, joinDate: '2026-03-10' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-emerald-100 text-emerald-700';
      case 'Pending': return 'bg-amber-100 text-amber-700';
      case 'Suspended': return 'bg-rose-100 text-rose-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTrustColor = (score) => {
    if (score >= 80) return 'bg-emerald-500';
    if (score >= 50) return 'bg-amber-500';
    return 'bg-rose-500';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
        <button className="bg-admin-sidebar text-white px-4 py-2 rounded-lg hover:bg-admin-hover transition-colors shadow-sm text-sm font-medium">
          Add New User
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex items-center bg-gray-50 rounded-lg px-3 py-2 w-full sm:w-80 border border-gray-200">
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input 
              type="text" 
              placeholder="Search users by name or email..." 
              className="bg-transparent border-none outline-none text-sm w-full text-gray-600"
            />
          </div>
          
          <div className="flex space-x-2">
            {['All', 'Active', 'Pending', 'Suspended'].map(f => (
              <button 
                key={f}
                onClick={() => setFilter(f)}
                className={clsx(
                  "px-3 py-1.5 text-sm font-medium rounded-lg transition-colors border",
                  filter === f 
                    ? "bg-blue-50 text-blue-600 border-blue-200" 
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                )}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr className="text-xs text-gray-500 uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">User Info</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium">Trust Score</th>
                <th className="px-6 py-4 font-medium">Join Date</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {dummyUsers.filter(u => filter === 'All' || u.status === filter).map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mr-3 border border-blue-200">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium text-gray-800">{user.name}</div>
                        <div className="text-xs text-gray-500">{user.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={clsx("px-2.5 py-1 rounded-full text-xs font-medium", getStatusColor(user.status))}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-gray-700 w-8">{user.trustScore}</span>
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className={clsx("h-2 rounded-full", getTrustColor(user.trustScore))} style={{ width: `${user.trustScore}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {user.joinDate}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-2 text-gray-400">
                      <button className="p-1.5 hover:bg-blue-50 hover:text-blue-600 rounded transition-colors"><Edit className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:bg-rose-50 hover:text-rose-600 rounded transition-colors"><Trash2 className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:bg-gray-100 hover:text-gray-600 rounded transition-colors"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Users;
