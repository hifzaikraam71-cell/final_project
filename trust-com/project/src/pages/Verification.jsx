import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'

export default function Verification() {
  const [filter, setFilter] = useState('Pending')

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Verification Requests</h1>
        <p className="text-gray-500">Review and approve user identity verifications</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">TOTAL</p>
          <p className="text-3xl font-bold text-gray-900">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">PENDING</p>
          <p className="text-3xl font-bold text-yellow-600">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">APPROVED</p>
          <p className="text-3xl font-bold text-green-600">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <p className="text-gray-500 text-sm font-semibold mb-2">REJECTED</p>
          <p className="text-3xl font-bold text-red-600">0</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 flex gap-2">
        {['All', 'Pending', 'Approved', 'Rejected'].map(f => (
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

      {/* Empty State */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center min-h-96">
        <CheckCircle2 size={80} className="text-gray-300 mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No pending verification requests</h2>
        <p className="text-gray-500 text-center">All verification requests have been processed</p>
      </div>
    </div>
  )
}
