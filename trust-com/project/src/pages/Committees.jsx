import React, { useState, useEffect } from 'react'
import { Search, Eye, Lock, Trash2 } from 'lucide-react'
import { supabase } from '../supabaseClient'

export default function Committees() {
  const [filter, setFilter] = useState('All')
  const [search, setSearch] = useState('')
  const [committees, setCommittees] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCommittees()
  }, [])

  const fetchCommittees = async () => {
    try {
      const { data, error } = await supabase.from('committees').select('*')
      if (error) throw error
      setCommittees(data || [])
    } catch (error) {
      console.error('Error fetching committees:', error)
    } finally {
      setLoading(false)
    }
  }

  const filteredCommittees = committees.filter(c => {
    const matchesFilter = filter === 'All' || c.status === filter
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
                          c.creator.toLowerCase().includes(search.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Committee Management</h1>
        <p className="text-gray-500">View, monitor, and manage all committees</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-5 gap-6 mb-8">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">TOTAL</p>
          <p className="text-3xl font-bold text-gray-900">9</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">ACTIVE</p>
          <p className="text-3xl font-bold text-accent">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">RECRUITING</p>
          <p className="text-3xl font-bold text-yellow-600">3</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">COMPLETED</p>
          <p className="text-3xl font-bold text-green-600">6</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">TOTAL CAPITAL</p>
          <p className="text-3xl font-bold text-accent">Rs. 608K</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 flex gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name or creator..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-accent"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'Active', 'Recruiting', 'Completed'].map(f => (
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

      {/* Committees Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">COMMITTEE</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">CREATOR</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">MEMBERS</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">MONTHLY</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">PROGRESS</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">STATUS</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan="7" className="px-6 py-4 text-center text-gray-500">Loading committees...</td>
              </tr>
            ) : filteredCommittees.length === 0 ? (
              <tr>
                <td colSpan="7" className="px-6 py-4 text-center text-gray-500">No committees found</td>
              </tr>
            ) : (
              filteredCommittees.map(committee => (
                <tr key={committee.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-gray-900">{committee.name}</p>
                      <p className="text-xs text-gray-500">{committee.duration_months} months · {committee.pool_amount} pool</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">{committee.creator_name}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{committee.current_members} / {committee.max_members}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{committee.monthly_premium}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div className="bg-accent h-2 rounded-full" style={{ width: `${Math.min(committee.progress_percentage, 100)}%` }}></div>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">{committee.progress_percentage}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      committee.status === 'Recruiting'
                        ? 'bg-yellow-100 text-yellow-700'
                        : committee.status === 'Active'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {committee.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <Eye size={18} className="text-gray-600" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-gray-200 transition-colors">
                        <Lock size={18} className="text-gray-600" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-100 transition-colors">
                        <Trash2 size={18} className="text-red-600" />
                      </button>
                    </div>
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
