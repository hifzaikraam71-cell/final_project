import React, { useState, useEffect } from 'react'
import { Users, Building2, DollarSign, AlertCircle, TrendingUp, CheckCircle } from 'lucide-react'
import { supabase } from '../supabaseClient'

export default function Overview() {
  const [recentUsers, setRecentUsers] = useState([])
  const [stats, setStats] = useState({ totalUsers: 0, activeCommittees: 0, openReports: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [usersRes, committeesRes, reportsRes] = await Promise.all([
        supabase.from('users').select('*').limit(5),
        supabase.from('committees').select('*').eq('status', 'Active'),
        supabase.from('reports').select('*').eq('status', 'Open')
      ])

      setRecentUsers(usersRes.data || [])
      setStats({
        totalUsers: 16,
        activeCommittees: committeesRes.data?.length || 0,
        openReports: reportsRes.data?.length || 0
      })
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">System Overview</h1>
          <p className="text-gray-500">Real-time platform metrics</p>
        </div>
        <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2">
          <span>+</span> New Committee
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        {/* Total Users */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="text-accent" size={24} />
            </div>
            <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded flex items-center gap-1">
              <TrendingUp size={14} /> +12%
            </span>
          </div>
          <h3 className="text-gray-500 text-sm font-semibold mb-1">TOTAL USERS</h3>
          <p className="text-3xl font-bold text-gray-900 mb-3">16</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-accent h-2 rounded-full" style={{ width: '75%' }}></div>
          </div>
        </div>

        {/* Active Committees */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Building2 className="text-green-600" size={24} />
            </div>
            <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">Live</span>
          </div>
          <h3 className="text-gray-500 text-sm font-semibold mb-1">ACTIVE COMMITTEES</h3>
          <p className="text-3xl font-bold text-gray-900 mb-3">{stats.activeCommittees}</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
          </div>
        </div>

        {/* Total Capital */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <DollarSign className="text-yellow-600" size={24} />
            </div>
            <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded">Managed</span>
          </div>
          <h3 className="text-gray-500 text-sm font-semibold mb-1">TOTAL CAPITAL</h3>
          <p className="text-3xl font-bold text-gray-900 mb-3">Rs. 608K</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '70%' }}></div>
          </div>
        </div>

        {/* Reports */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <span className="bg-red-100 text-red-700 text-xs font-semibold px-2 py-1 rounded">{stats.openReports} open</span>
          </div>
          <h3 className="text-gray-500 text-sm font-semibold mb-1">REPORTS</h3>
          <p className="text-3xl font-bold text-gray-900 mb-1">{stats.openReports}</p>
          <p className="text-xs text-red-600">0 suspended users</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
            <div className="bg-red-500 h-2 rounded-full" style={{ width: '0%' }}></div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Recent Users and Open Reports */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Users */}
        <div className="col-span-2 bg-white rounded-lg p-6 shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Users</h2>
            <a href="#" className="text-accent font-semibold text-sm hover:underline">View all →</a>
          </div>
          <div className="space-y-3">
            {loading ? (
              <p className="text-gray-500 text-center py-4">Loading users...</p>
            ) : recentUsers.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No users found</p>
            ) : (
              recentUsers.map(user => (
                <div key={user.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center font-bold text-white text-sm">
                      {user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Trust</p>
                      <p className="font-semibold text-gray-900">{user.trust_score}%</p>
                    </div>
                    <div className="w-16">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div className="bg-gray-400 h-2 rounded-full" style={{ width: `${user.trust_score}%` }}></div>
                      </div>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
                      user.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {user.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Open Reports */}
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex flex-col items-center justify-center">
          <div className="flex justify-between items-center w-full mb-8">
            <h2 className="text-xl font-bold text-gray-900">Open Reports</h2>
            <a href="#" className="text-accent font-semibold text-sm hover:underline">View all →</a>
          </div>
          <div className="flex flex-col items-center justify-center flex-1">
            <CheckCircle size={64} className="text-gray-300 mb-4" />
            <p className="text-gray-500 font-semibold text-center">No open reports</p>
          </div>
        </div>
      </div>
    </div>
  )
}
