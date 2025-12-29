import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from 'recharts';

const volumeData = [
  { name: 'Mon', web: 400, whatsapp: 240, email: 200 },
  { name: 'Tue', web: 300, whatsapp: 139, email: 220 },
  { name: 'Wed', web: 200, whatsapp: 980, email: 229 },
  { name: 'Thu', web: 278, whatsapp: 390, email: 200 },
  { name: 'Fri', web: 189, whatsapp: 480, email: 218 },
  { name: 'Sat', web: 239, whatsapp: 380, email: 250 },
  { name: 'Sun', web: 349, whatsapp: 430, email: 210 },
];

const sentimentData = [
  { name: 'Positive', value: 65, color: '#10b981' },
  { name: 'Neutral', value: 25, color: '#64748b' },
  { name: 'Negative', value: 10, color: '#ef4444' },
];

const performanceData = [
  { name: '00:00', responseTime: 30 },
  { name: '04:00', responseTime: 25 },
  { name: '08:00', responseTime: 45 },
  { name: '12:00', responseTime: 120 },
  { name: '16:00', responseTime: 90 },
  { name: '20:00', responseTime: 50 },
  { name: '23:59', responseTime: 35 },
];

const Analytics: React.FC = () => {
  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Analytics Overview</h2>
            <p className="text-slate-400 mt-1">Deep dive into your support metrics and bot performance.</p>
          </div>
          <div className="flex bg-surface-dark p-1 rounded-lg border border-surface-border self-start">
             <button className="flex items-center gap-2 px-4 py-2 rounded text-sm font-medium text-white bg-surface-border/50 hover:bg-surface-border transition-colors">
                <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                Oct 24 - Oct 31, 2024
             </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard title="CSAT Score" value="4.8/5" trend="+0.2" good={true} icon="sentiment_satisfied" />
          <KPICard title="Resolution Rate" value="94.2%" trend="+1.5%" good={true} icon="check_circle" />
          <KPICard title="Avg Handle Time" value="2m 14s" trend="-12s" good={true} icon="schedule" />
          <KPICard title="Cost Savings" value="$12,450" trend="+$2.4k" good={true} icon="savings" />
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-[400px]">
          {/* Volume by Channel */}
          <div className="bg-surface-dark border border-surface-border rounded-xl p-6 flex flex-col">
            <h3 className="text-lg font-bold text-white mb-2">Volume by Channel</h3>
             <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={volumeData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#2a3441" vertical={false} />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a222d', borderColor: '#2a3441', borderRadius: '8px', color: '#fff' }}
                    cursor={{fill: '#2a3441', opacity: 0.4}}
                  />
                  <Legend />
                  <Bar dataKey="web" name="Web Widget" stackId="a" fill="#136dec" radius={[0, 0, 4, 4]} />
                  <Bar dataKey="whatsapp" name="WhatsApp" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
                  <Bar dataKey="email" name="Email" stackId="a" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
             </div>
          </div>

          {/* Sentiment Analysis */}
          <div className="bg-surface-dark border border-surface-border rounded-xl p-6 flex flex-col">
            <h3 className="text-lg font-bold text-white mb-2">Customer Sentiment</h3>
            <div className="flex-1 min-h-0 relative">
               <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: '#1a222d', borderColor: '#2a3441', borderRadius: '8px', color: '#fff' }} />
                  <Legend verticalAlign="bottom" height={36}/>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">4.8</p>
                  <p className="text-xs text-slate-400">Average</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Charts & Tables */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
           {/* Response Time Trend */}
           <div className="lg:col-span-2 bg-surface-dark border border-surface-border rounded-xl p-6 h-[350px] flex flex-col">
              <h3 className="text-lg font-bold text-white mb-2">Response Time (Hourly Avg)</h3>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#2a3441" vertical={false} />
                    <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} unit="s" />
                    <Tooltip contentStyle={{ backgroundColor: '#1a222d', borderColor: '#2a3441', borderRadius: '8px', color: '#fff' }} />
                    <Line type="monotone" dataKey="responseTime" stroke="#f59e0b" strokeWidth={3} dot={{r: 4, fill: '#f59e0b', strokeWidth: 2, stroke: '#1a222d'}} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
           </div>

           {/* Top Performing Agents */}
           <div className="bg-surface-dark border border-surface-border rounded-xl p-6 flex flex-col overflow-hidden">
             <h3 className="text-lg font-bold text-white mb-4">Top Agents</h3>
             <div className="flex flex-col gap-4 overflow-y-auto pr-2">
                {[
                  { name: 'Sarah Jenkins', resolved: 142, rating: 4.9, img: 'https://i.pravatar.cc/150?u=sarah' },
                  { name: 'Michael Chen', resolved: 128, rating: 4.8, img: 'https://i.pravatar.cc/150?u=michael' },
                  { name: 'AI Bot_01', resolved: 843, rating: 4.7, img: null, isBot: true },
                  { name: 'Jessica Doe', resolved: 95, rating: 4.6, img: 'https://i.pravatar.cc/150?u=jessica' },
                ].map((agent, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-[#111822] border border-surface-border">
                    <div className="flex items-center gap-3">
                      {agent.isBot ? (
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white"><span className="material-symbols-outlined text-sm">smart_toy</span></div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-cover bg-center" style={{ backgroundImage: `url(${agent.img})` }}></div>
                      )}
                      <div>
                        <p className="text-sm font-bold text-white">{agent.name}</p>
                        <p className="text-xs text-slate-500">{agent.resolved} resolved</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-yellow-400">
                      <span className="text-sm font-bold">{agent.rating}</span>
                      <span className="material-symbols-outlined text-[14px] icon-filled">star</span>
                    </div>
                  </div>
                ))}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
};

const KPICard = ({ title, value, trend, good, icon }: any) => (
  <div className="bg-surface-dark border border-surface-border p-5 rounded-xl flex flex-col gap-2">
    <div className="flex justify-between items-start">
      <div className="p-2 rounded-lg bg-background-dark border border-surface-border text-slate-400">
        <span className="material-symbols-outlined">{icon}</span>
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${good ? 'text-emerald-400 bg-emerald-400/10' : 'text-rose-400 bg-rose-400/10'}`}>
        {trend}
      </span>
    </div>
    <div className="mt-2">
      <h3 className="text-2xl font-bold text-white">{value}</h3>
      <p className="text-sm text-slate-400">{title}</p>
    </div>
  </div>
);

export default Analytics;