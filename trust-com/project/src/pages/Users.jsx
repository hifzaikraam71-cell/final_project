import React, { useState, useEffect } from 'react'
import { Search, Ban } from 'lucide-react'
import { supabase } from '../supabaseClient'

export default function Users() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase.from('users').select('*')
      if (error) throw error
      setUsers(data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown'
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  const filteredUsers = users.filter(user => {
    const matchesFilter = filter === 'All' || user.status === filter
    const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) ||
                          user.email.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">User Management</h1>
        <p className="text-gray-500">Click any user row to view full profile</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">TOTAL USERS</p>
          <p className="text-3xl font-bold text-gray-900">16</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">ACTIVE</p>
          <p className="text-3xl font-bold text-green-600">6</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">SUSPENDED</p>
          <p className="text-3xl font-bold text-red-600">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">AVG TRUST SCORE</p>
          <p className="text-3xl font-bold text-accent">0%</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Active', 'Suspended', 'Pending'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-3 rounded-lg font-semibold transition-all ${
                filter === f
                  ? 'bg-accent text-white'
                  : 'bg-white border border-gray-200 text-gray-700 hover:border-accent'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">USER</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">TRUST SCORE</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">STATUS</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">COMMITTEES</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">JOINED</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">ACTION</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">Loading users...</td>
              </tr>
            ) : filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-4 text-center text-gray-500">No users found</td>
              </tr>
            ) : (
              filteredUsers.map(user => (
                <tr key={user.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center font-bold text-white text-sm">
                        {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-20 bg-gray-200 rounded-full h-2">
                        <div className="bg-gray-400 h-2 rounded-full" style={{ width: `${user.trust_score}%` }}></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{user.trust_score}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      user.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : user.status === 'Suspended'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{user.committees_count}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{formatDate(user.joined_date)}</td>
                  <td className="px-6 py-4">
                    <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                      <Ban size={18} className="text-gray-600" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
