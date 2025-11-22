import React from 'react';
import { Roundup } from '../types';
import { Plus, FileText, TrendingUp, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  roundups: Roundup[];
  onCreateNew: () => void;
}

const data = [
  { name: 'Mon', credits: 12 },
  { name: 'Tue', credits: 19 },
  { name: 'Wed', credits: 3 },
  { name: 'Thu', credits: 5 },
  { name: 'Fri', credits: 22 },
  { name: 'Sat', credits: 30 },
  { name: 'Sun', credits: 10 },
];

const Dashboard: React.FC<DashboardProps> = ({ roundups, onCreateNew }) => {
  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Creator</h1>
          <p className="text-slate-500 mt-1">You have 840 credits remaining this month.</p>
        </div>
        <button
          onClick={onCreateNew}
          className="inline-flex items-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-slate-900 hover:bg-slate-800 transition-all"
        >
          <Plus size={18} className="mr-2" />
          New Roundup
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Articles Generated</h3>
            <FileText className="text-indigo-500" size={20} />
          </div>
          <p className="text-3xl font-bold text-slate-900">{roundups.length}</p>
          <p className="text-xs text-green-600 mt-2 flex items-center">
            <TrendingUp size={12} className="mr-1" /> +12% from last week
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Words Written</h3>
            <TrendingUp className="text-emerald-500" size={20} />
          </div>
          <p className="text-3xl font-bold text-slate-900">{(roundups.length * 1500).toLocaleString()}</p>
          <p className="text-xs text-slate-400 mt-2">Estimated Total</p>
        </div>

        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
           <div className="flex items-center justify-between mb-2">
             <h3 className="text-slate-500 text-sm font-medium uppercase tracking-wider">Credit Usage</h3>
           </div>
           <div className="flex-1 min-h-[80px]">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data}>
                  <Bar dataKey="credits" radius={[4, 4, 0, 0]}>
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 5 ? '#4f46e5' : '#e2e8f0'} />
                    ))}
                  </Bar>
                  <Tooltip cursor={{fill: 'transparent'}} />
                </BarChart>
             </ResponsiveContainer>
           </div>
        </div>
      </div>

      {/* Recent Roundups Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-semibold text-slate-900">Recent Roundups</h3>
        </div>
        
        {roundups.length === 0 ? (
           <div className="p-12 text-center text-slate-500">
             <p>No roundups yet. Click "New Roundup" to start.</p>
           </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-100">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Products</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Action</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-100">
                {roundups.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="h-8 w-8 rounded bg-indigo-100 flex items-center justify-center text-indigo-600 mr-3">
                          <FileText size={16} />
                        </div>
                        <div className="text-sm font-medium text-slate-900 max-w-[200px] truncate">{r.title}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {r.products.length} Items
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      <div className="flex items-center">
                        <Clock size={14} className="mr-1.5 text-slate-400" />
                        {new Date(r.date).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                        {r.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button className="text-indigo-600 hover:text-indigo-900">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
