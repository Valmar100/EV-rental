
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Database, TrendingUp, Users, Calendar } from 'lucide-react';

const MOCK_DATA = [
  { name: 'Mon', bookings: 4, revenue: 400 },
  { name: 'Tue', bookings: 3, revenue: 300 },
  { name: 'Wed', bookings: 7, revenue: 700 },
  { name: 'Thu', bookings: 5, revenue: 500 },
  { name: 'Fri', bookings: 12, revenue: 1200 },
  { name: 'Sat', bookings: 15, revenue: 1500 },
  { name: 'Sun', bookings: 10, revenue: 1000 },
];

const Admin: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto py-32 px-6 space-y-8">
        <div className="text-center space-y-2">
          <Database className="mx-auto text-red-600 mb-4" size={48} />
          <h1 className="text-3xl font-black italic uppercase">Restricted Access</h1>
          <p className="text-gray-500">Authorized personnel only.</p>
        </div>
        <input 
          type="password" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Admin Password (hint: 2025)"
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 focus:ring-1 focus:ring-red-600 outline-none"
        />
        <button 
          onClick={() => password === '2025' && setIsAuthenticated(true)}
          className="w-full bg-white text-black py-4 rounded-xl font-bold hover:bg-gray-200"
        >
          LOG IN
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-black italic uppercase">Dashboard</h1>
          <p className="text-gray-500 text-sm">Real-time rental metrics and fleet tracking.</p>
        </div>
        <div className="flex gap-2">
          <div className="bg-green-500/10 text-green-500 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            LIVE
          </div>
        </div>
      </header>

      {/* Grid Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Weekly Revenue', value: '$5,600', icon: TrendingUp, color: 'text-green-500' },
          { label: 'Active Rentals', value: '18', icon: Calendar, color: 'text-blue-500' },
          { label: 'New Customers', value: '42', icon: Users, color: 'text-purple-500' },
          { label: 'Fleet Status', value: '98%', icon: Database, color: 'text-red-500' },
        ].map((s, i) => (
          <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-2">
            <s.icon className={`${s.color} mb-2`} size={24} />
            <p className="text-xs uppercase tracking-widest text-gray-500 font-bold">{s.label}</p>
            <h3 className="text-3xl font-bold font-mono tracking-tighter">{s.value}</h3>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
          <h3 className="text-xl font-bold uppercase italic tracking-tighter">Revenue Overview (7d)</h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="name" stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#555" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
                />
                <Bar dataKey="revenue" radius={[4, 4, 0, 0]}>
                  {MOCK_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? '#dc2626' : '#ffffff20'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
          <h3 className="text-xl font-bold uppercase italic tracking-tighter">Recent Bookings</h3>
          <div className="space-y-4">
            {[
              { id: 'TR-1082', name: 'John Doe', status: 'In Progress', date: 'Feb 24 - Feb 27' },
              { id: 'TR-1083', name: 'Sarah Wilson', status: 'Pending', date: 'Feb 25 - Mar 01' },
              { id: 'TR-1084', name: 'Mike Ross', status: 'Confirmed', date: 'Feb 28 - Mar 02' },
              { id: 'TR-1085', name: 'Emily Blunt', status: 'Completed', date: 'Feb 15 - Feb 18' },
              { id: 'TR-1086', name: 'David Lee', status: 'Canceled', date: 'Mar 10 - Mar 12' },
            ].map((b) => (
              <div key={b.id} className="flex justify-between items-center p-3 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.05] transition-colors">
                <div>
                  <p className="font-bold text-sm">{b.name}</p>
                  <p className="text-[10px] text-gray-500 font-mono">{b.id} • {b.date}</p>
                </div>
                <div className={`text-[10px] px-2 py-0.5 rounded-full font-black uppercase ${
                  b.status === 'Completed' ? 'bg-green-500/20 text-green-500' :
                  b.status === 'Pending' ? 'bg-amber-500/20 text-amber-500' :
                  b.status === 'In Progress' ? 'bg-blue-500/20 text-blue-500' :
                  'bg-white/10 text-white/50'
                }`}>
                  {b.status}
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-3 text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest border-t border-white/5 pt-6">
            View All Records
          </button>
        </div>
      </div>
    </div>
  );
};

export default Admin;
