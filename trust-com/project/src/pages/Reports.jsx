import React, { useState } from 'react'
import { CheckCircle2, Download, AlertCircle } from 'lucide-react'

export default function Reports() {
  const [statusFilter, setStatusFilter] = useState('All')
  const [severityFilter, setSeverityFilter] = useState('All')

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Reports & Complaints</h1>
          <p className="text-gray-500">Review and action user-submitted reports</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 rounded-lg font-semibold border border-gray-200 text-gray-700 hover:border-accent transition-all">
            Complaints
          </button>
          <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-colors flex items-center gap-2">
            <Download size={18} />
            Download Reports
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="text-red-600" size={24} />
            </div>
            <p className="text-gray-500 text-sm font-semibold">OPEN REPORTS</p>
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="text-green-600" size={24} />
            </div>
            <p className="text-gray-500 text-sm font-semibold">RESOLVED</p>
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
        </div>
        <div className="bg-white rounded-lg p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <AlertCircle className="text-yellow-600" size={24} />
            </div>
            <p className="text-gray-500 text-sm font-semibold">HIGH SEVERITY</p>
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="mb-6 flex gap-6 items-center">
        <div>
          <label className="text-sm font-semibold text-gray-700 mr-3">Status:</label>
          <div className="flex gap-2 inline-flex">
            {['All', 'Open', 'Resolved', 'Ignored'].map(f => (
              <button
                key={f}
                onClick={() => setStatusFilter(f)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                  statusFilter === f
                    ? 'bg-accent text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-accent'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-gray-700 mr-3">Severity:</label>
          <div className="flex gap-2 inline-flex">
            {['All', 'High', 'Medium', 'Low'].map(f => (
              <button
                key={f}
                onClick={() => setSeverityFilter(f)}
                className={`px-4 py-2 rounded-lg font-semibold transition-all text-sm ${
                  severityFilter === f
                    ? 'bg-accent text-white'
                    : 'bg-white border border-gray-200 text-gray-700 hover:border-accent'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Empty State */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-100 p-12 flex flex-col items-center justify-center min-h-96">
        <CheckCircle2 size={80} className="text-gray-300 mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-2">No reports found</h2>
        <p className="text-gray-500 text-center">No reports match the selected filters.</p>
      </div>
    </div>
  )
}
