import { useState } from 'react';
import { Search, Filter, Users, DollarSign, Calendar, ArrowUpRight } from 'lucide-react';
import clsx from 'clsx';

const Committees = () => {
  const dummyCommittees = [
    { id: 1, name: 'Tech Startup Fund', creator: 'Alice Freeman', members: 12, amount: 500, progress: 65, status: 'Active' },
    { id: 2, name: 'Real Estate Pool', creator: 'Diana Prince', members: 8, amount: 1000, progress: 30, status: 'Active' },
    { id: 3, name: 'Crypto Investment', creator: 'Bob Smith', members: 5, amount: 200, progress: 0, status: 'Pending' },
    { id: 4, name: 'Family Savings', creator: 'Evan Wright', members: 15, amount: 100, progress: 100, status: 'Completed' },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'Active': return 'bg-emerald-100 text-emerald-700 border-emerald-200';
      case 'Pending': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'Completed': return 'bg-blue-100 text-blue-700 border-blue-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Committee Management</h1>
        <button className="bg-admin-sidebar text-white px-4 py-2 rounded-lg hover:bg-admin-hover transition-colors shadow-sm text-sm font-medium">
          Create Committee
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center bg-white rounded-lg px-3 py-2 w-full max-w-md border border-gray-200 shadow-sm">
          <Search className="w-4 h-4 text-gray-400 mr-2" />
          <input 
            type="text" 
            placeholder="Search committees..." 
            className="bg-transparent border-none outline-none text-sm w-full text-gray-600"
          />
        </div>
        <button className="flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 shadow-sm transition-colors">
          <Filter className="w-4 h-4 mr-2" /> Filter
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {dummyCommittees.map(committee => (
          <div key={committee.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer relative">
            <div className="p-5 border-b border-gray-50">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-gray-800 text-lg leading-tight">{committee.name}</h3>
                <span className={clsx("px-2 py-0.5 rounded text-xs font-semibold border", getStatusColor(committee.status))}>
                  {committee.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 flex items-center">
                Created by <span className="font-medium text-gray-700 ml-1">{committee.creator}</span>
              </p>
            </div>
            
            <div className="p-5 bg-gray-50/50 space-y-4">
              <div className="flex justify-between">
                <div className="flex items-center text-sm text-gray-600">
                  <Users className="w-4 h-4 mr-2 text-gray-400" />
                  {committee.members} Members
                </div>
                <div className="flex items-center text-sm font-bold text-gray-800">
                  <DollarSign className="w-4 h-4 text-emerald-500" />
                  {committee.amount}/mo
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-medium text-gray-600">Cycle Progress</span>
                  <span className="font-bold text-blue-600">{committee.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div className="bg-blue-500 h-1.5 rounded-full transition-all duration-500" style={{ width: `${committee.progress}%` }}></div>
                </div>
              </div>
            </div>

            <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-1.5 rounded-md shadow-sm border border-gray-200 backdrop-blur-sm">
               <ArrowUpRight className="w-4 h-4 text-gray-700" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Committees;
