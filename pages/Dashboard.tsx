import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', total: 40, resolved: 24 },
  { name: 'Tue', total: 30, resolved: 18 },
  { name: 'Wed', total: 60, resolved: 40 },
  { name: 'Thu', total: 90, resolved: 65 },
  { name: 'Fri', total: 70, resolved: 50 },
  { name: 'Sat', total: 45, resolved: 35 },
  { name: 'Sun', total: 50, resolved: 40 },
];

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('24h');

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Good morning, Alex</h2>
            <p className="text-slate-400 mt-1">Here is what's happening with your support agents today.</p>
          </div>
          <div className="flex bg-surface-dark p-1 rounded-lg border border-surface-border self-start">
            <button 
              onClick={() => setTimeRange('24h')}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${timeRange === '24h' ? 'bg-surface-border text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              Last 24h
            </button>
            <button 
              onClick={() => setTimeRange('7d')}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${timeRange === '7d' ? 'bg-surface-border text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              7 Days
            </button>
            <button 
              onClick={() => setTimeRange('30d')}
              className={`px-4 py-1.5 rounded text-sm font-medium transition-colors ${timeRange === '30d' ? 'bg-surface-border text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
            >
              30 Days
            </button>
          </div>
        </div>

        {/* Insight Banner */}
        <div className="p-4 rounded-lg border border-orange-500/30 bg-orange-500/10 flex items-start gap-4">
          <div className="p-2 bg-orange-500/20 rounded-full text-orange-500 flex items-center justify-center">
            <span className="material-symbols-outlined">lightbulb</span>
          </div>
          <div className="flex flex-col gap-1">
            <p className="text-white text-sm font-bold">Optimization Opportunity</p>
            <p className="text-slate-300 text-sm">High drop-off detected in 'Refund Request' flow on Step 3.</p>
          </div>
          <button 
            onClick={() => navigate('/app/studio')}
            className="ml-auto text-sm text-orange-400 hover:text-orange-300 font-medium whitespace-nowrap"
          >
            Review Flow
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard 
            title="Total Conversations" 
            value="1,240" 
            trend="+12%" 
            trendUp={true} 
            icon="chat" 
            onClick={() => navigate('/app/analytics')}
          />
          <StatCard 
            title="Bot Deflection Rate" 
            value="68%" 
            trend="+5%" 
            trendUp={true} 
            icon="smart_toy" 
            onClick={() => navigate('/app/analytics')}
          />
          <StatCard 
            title="Avg Response Time" 
            value="1m 45s" 
            trend="-10s" 
            trendUp={true} 
            icon="timer" 
            isInverse 
            onClick={() => navigate('/app/analytics')}
          />
          <StatCard 
            title="Human Handoffs" 
            value="32%" 
            trend="+2%" 
            trendUp={false} 
            icon="support_agent" 
            isInverse 
            onClick={() => navigate('/app/analytics')}
          />
        </div>

        {/* Charts & Intent */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main Chart */}
          <div className="lg:col-span-2 flex flex-col rounded-xl p-6 border border-surface-border bg-surface-dark shadow-sm h-[400px]">
            <div className="flex justify-between items-start mb-6">
              <div className="flex flex-col gap-1">
                <p className="text-white text-lg font-bold leading-tight">Conversation Volume</p>
                <p className="text-slate-500 text-sm font-normal">Daily interaction count vs resolution</p>
              </div>
            </div>
            <div className="flex-1 w-full min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#136dec" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#136dec" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="name" stroke="#92a9c9" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a222d', border: '1px solid #2a3441', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="total" stroke="#136dec" fillOpacity={1} fill="url(#colorTotal)" strokeWidth={3} />
                  <Area type="monotone" dataKey="resolved" stroke="#92a9c9" fill="none" strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Intents */}
          <div 
            onClick={() => navigate('/app/analytics')}
            className="flex flex-col gap-4 rounded-xl p-6 border border-surface-border bg-surface-dark shadow-sm cursor-pointer hover:border-primary/50 transition-colors"
          >
            <div className="flex flex-col gap-1 mb-2">
              <p className="text-white text-lg font-bold leading-tight">Top Intents</p>
              <p className="text-slate-500 text-sm font-normal">Why customers are contacting</p>
            </div>
            <div className="flex flex-col gap-6 flex-1 justify-center">
              <IntentBar label="Return Status" value="42%" color="bg-primary" />
              <IntentBar label="Product Inquiry" value="28%" color="bg-purple-500" />
              <IntentBar label="Billing Issue" value="15%" color="bg-teal-400" />
              <IntentBar label="Account Access" value="10%" color="bg-slate-500" />
            </div>
          </div>
        </div>

        {/* Recent Interactions Table */}
        <div className="flex flex-col rounded-xl border border-surface-border bg-surface-dark shadow-sm overflow-hidden mb-8">
          <div className="p-6 border-b border-surface-border flex justify-between items-center">
            <h3 className="text-white text-lg font-bold">Recent Interactions</h3>
            <button onClick={() => navigate('/app/inbox')} className="text-primary text-sm font-medium hover:underline">View All</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#233348] text-xs text-slate-400 uppercase tracking-wide">
                  <th className="p-4 font-semibold">User</th>
                  <th className="p-4 font-semibold">Intent</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Duration</th>
                  <th className="p-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border">
                {[
                  { user: 'John Doe', intent: 'Return Status', status: 'Resolved', time: '2m 30s', color: 'bg-indigo-500' },
                  { user: 'Alice Smith', intent: 'Product Inquiry', status: 'Resolved', time: '1m 12s', color: 'bg-pink-500' },
                  { user: 'Mike K.', intent: 'Billing Issue', status: 'Escalated', time: '5m 45s', color: 'bg-orange-500', badgeColor: 'text-orange-500 bg-orange-500/10' },
                ].map((row, i) => (
                  <tr 
                    key={i} 
                    onClick={() => navigate('/app/inbox')}
                    className="hover:bg-surface-border/50 transition-colors cursor-pointer"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full ${row.color} flex items-center justify-center text-white text-xs font-bold`}>
                          {row.user.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-white text-sm font-medium">{row.user}</span>
                      </div>
                    </td>
                    <td className="p-4 text-slate-300 text-sm">{row.intent}</td>
                    <td className="p-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium ${row.badgeColor || 'text-green-500 bg-green-500/10'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${row.badgeColor ? 'bg-orange-500' : 'bg-green-500'}`}></span>
                        {row.status}
                      </span>
                    </td>
                    <td className="p-4 text-slate-400 text-sm">{row.time}</td>
                    <td className="p-4 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate('/app/inbox');
                        }}
                        className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-surface-border rounded-full"
                        title="View Conversation"
                      >
                        <span className="material-symbols-outlined text-[20px]">visibility</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, trendUp, icon, isInverse, onClick }: any) => {
  // Logic for color: usually up is green (good), but for response time/handoffs up might be bad
  const isGood = isInverse ? !trendUp : trendUp;
  const colorClass = isGood ? 'text-emerald-500' : 'text-orange-500';
  const arrowIcon = trendUp ? 'trending_up' : 'trending_down';

  return (
    <div 
      onClick={onClick}
      className={`bg-surface-dark border border-surface-border p-5 rounded-xl flex flex-col gap-4 relative overflow-hidden group hover:border-primary/50 transition-colors ${onClick ? 'cursor-pointer' : ''}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        <span className="material-symbols-outlined text-4xl text-white">{icon}</span>
      </div>
      <div className="flex flex-col gap-1">
        <p className="text-slate-400 text-sm font-medium">{title}</p>
        <h3 className="text-2xl font-bold text-white">{value}</h3>
      </div>
      <div className={`flex items-center gap-1 ${colorClass} text-sm font-medium`}>
        <span className="material-symbols-outlined text-base">{arrowIcon}</span>
        <span>{trend}</span>
      </div>
    </div>
  );
};

const IntentBar = ({ label, value, color }: any) => (
  <div className="flex flex-col gap-1">
    <div className="flex justify-between text-sm">
      <span className="text-slate-200">{label}</span>
      <span className="text-white font-bold">{value}</span>
    </div>
    <div className="w-full bg-[#233348] rounded-full h-2">
      <div className={`${color} h-2 rounded-full`} style={{ width: value }}></div>
    </div>
  </div>
);

export default Dashboard;