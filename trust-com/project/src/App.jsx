import React, { useState, useEffect } from 'react'
import { Grid3x3 as Grid3X3, Users as UsersIcon, Building2, Shield, FileText, ExternalLink, LogOut } from 'lucide-react'
import { supabase } from './supabaseClient'
import Overview from './pages/Overview'
import Users from './pages/Users'
import Committees from './pages/Committees'
import Verification from './pages/Verification'
import Reports from './pages/Reports'

export default function App() {
  const [activeTab, setActiveTab] = useState('overview')
  const [adminUser, setAdminUser] = useState({ name: 'Loading...', email: '' })

  useEffect(() => {
    fetchAdminUser()
  }, [])

  const fetchAdminUser = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('name, email')
        .eq('name', 'Maida Amjad')
        .maybeSingle()

      if (error) throw error
      if (data) {
        setAdminUser(data)
      }
    } catch (error) {
      console.error('Error fetching admin user:', error)
    }
  }

  const navItems = [
    { id: 'overview', label: 'Overview', icon: Grid3X3 },
    { id: 'users', label: 'Users', icon: UsersIcon },
    { id: 'committees', label: 'Committees', icon: Building2 },
    { id: 'verification', label: 'Verification', icon: Shield },
    { id: 'reports', label: 'Reports', icon: FileText },
  ]

  return (
    <div className="flex h-screen bg-light-bg">
      {/* Sidebar */}
      <div className="w-64 bg-navy text-white flex flex-col fixed h-full">
        {/* Brand */}
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <span className="font-bold text-white">T</span>
            </div>
            <div>
              <h1 className="font-bold text-lg">TrustCom</h1>
              <p className="text-xs text-gray-400">Admin Portal</p>
            </div>
          </div>
        </div>

        {/* User Profile */}
        <div className="px-6 py-4 border-b border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center font-bold text-sm">
              {adminUser.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
            </div>
            <div>
              <p className="font-semibold text-sm">{adminUser.name}</p>
              <p className="text-xs text-gray-400">Super Administrator</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6">
          <div className="space-y-2">
            {navItems.map(item => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive
                      ? 'bg-accent text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon size={20} />
                  <span className="font-medium">{item.label}</span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Bottom Links */}
        <div className="px-4 py-6 border-t border-gray-700 space-y-2">
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 transition-all">
            <ExternalLink size={20} />
            <span className="font-medium">User Portal</span>
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-900/20 transition-all">
            <LogOut size={20} />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="ml-64 flex-1 overflow-auto">
        {activeTab === 'overview' && <Overview />}
        {activeTab === 'users' && <Users />}
        {activeTab === 'committees' && <Committees />}
        {activeTab === 'verification' && <Verification />}
        {activeTab === 'reports' && <Reports />}
      </div>
    </div>
  )
}
