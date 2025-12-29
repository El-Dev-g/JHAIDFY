import React, { useState } from 'react';

// --- Sub-Components for each Settings Section ---

const GeneralSettings = () => (
  <div className="max-w-3xl space-y-8 animate-in fade-in duration-300">
    <div>
      <h2 className="text-2xl font-bold text-white mb-1">General Settings</h2>
      <p className="text-slate-400">Manage your workspace details and global configurations.</p>
    </div>

    <div className="bg-surface-dark border border-surface-border rounded-xl p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Workspace Name</label>
          <input type="text" defaultValue="JHAIDIFY Support" className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Support Email</label>
          <input type="email" defaultValue="support@jhaidify.com" className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Workspace URL</label>
        <div className="flex">
          <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-surface-border bg-surface-border/30 text-slate-400 text-sm">
            jhaidify.com/
          </span>
          <input type="text" defaultValue="support-team" className="flex-1 bg-[#111822] border border-surface-border rounded-none rounded-r-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-slate-300">Timezone</label>
        <select className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm appearance-none">
          <option>(GMT-08:00) Pacific Time (US & Canada)</option>
          <option>(GMT-05:00) Eastern Time (US & Canada)</option>
          <option>(GMT+00:00) UTC</option>
          <option>(GMT+01:00) London</option>
        </select>
      </div>
    </div>

    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
      <h3 className="text-lg font-bold text-white mb-2">Danger Zone</h3>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-200">Delete Workspace</p>
          <p className="text-xs text-slate-400">Permanently remove your workspace and all data. This cannot be undone.</p>
        </div>
        <button 
          onClick={() => {
            if (confirm("Are you SURE you want to delete this workspace? This cannot be undone.")) {
              alert("Workspace deletion scheduled.");
            }
          }}
          className="px-4 py-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 text-sm font-bold rounded-lg transition-colors border border-red-500/20"
        >
          Delete Workspace
        </button>
      </div>
    </div>
  </div>
);

const AccountSettings = () => (
  <div className="max-w-3xl space-y-8 animate-in fade-in duration-300">
    <div>
      <h2 className="text-2xl font-bold text-white mb-1">Account Preferences</h2>
      <p className="text-slate-400">Manage your personal profile and login security.</p>
    </div>

    <div className="bg-surface-dark border border-surface-border rounded-xl p-6 flex flex-col gap-6">
      <div className="flex items-center gap-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-cover bg-center border-2 border-surface-border" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuSm_Oxim7R17wIhL6Qd-zBa2Z5OyDuG1MyEC7E64_1wwD5dkPdcMppczMGV8KAK2j20JKKNTJszSC6-9v95crEyIY2eevfmlvxVrUkKQ5dJ9dUz54IzVhBgm4Xyns6EyPbG6EPpzUf3-KpH_LDipY7Bwm4wzVzgwxkP7WZL_RuqX-473Fb84q4gn_VUCmFkweDzIvxt7-wHNB_XvK5uJNiyyig4CfQGRYIIa-CqXg_kEhND3oHVDH9M-ucan_6tf6zLq8nHrxxN0z")' }}></div>
          <button className="absolute bottom-0 right-0 p-1.5 bg-primary text-white rounded-full border border-surface-dark hover:bg-primary-dark transition-colors">
            <span className="material-symbols-outlined text-[14px]">edit</span>
          </button>
        </div>
        <div>
          <h3 className="text-lg font-bold text-white">Alex Morgan</h3>
          <p className="text-sm text-slate-400">Admin • alex@jhaidify.com</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Full Name</label>
          <input type="text" defaultValue="Alex Morgan" className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Email Address</label>
          <input type="email" defaultValue="alex@jhaidify.com" className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm" />
        </div>
      </div>

      <div className="border-t border-surface-border pt-6 mt-2">
        <h3 className="text-base font-bold text-white mb-4">Password & Security</h3>
        <button className="flex items-center justify-between w-full p-3 rounded-lg border border-surface-border bg-[#111822] hover:border-slate-500 transition-colors group">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-surface-border/50 rounded-lg text-slate-300">
              <span className="material-symbols-outlined">lock</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-white">Change Password</p>
              <p className="text-xs text-slate-500">Last changed 3 months ago</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-400 group-hover:text-white">chevron_right</span>
        </button>

         <button className="flex items-center justify-between w-full p-3 rounded-lg border border-surface-border bg-[#111822] hover:border-slate-500 transition-colors group mt-3">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-surface-border/50 rounded-lg text-slate-300">
              <span className="material-symbols-outlined">verified_user</span>
            </div>
            <div className="text-left">
              <p className="text-sm font-medium text-white">Two-Factor Authentication</p>
              <p className="text-xs text-green-500">Enabled</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-slate-400 group-hover:text-white">chevron_right</span>
        </button>
      </div>
    </div>
  </div>
);

const NotificationsSettings = () => (
  <div className="max-w-3xl space-y-8 animate-in fade-in duration-300">
    <div>
      <h2 className="text-2xl font-bold text-white mb-1">Notifications</h2>
      <p className="text-slate-400">Choose what updates you want to receive.</p>
    </div>

    <div className="bg-surface-dark border border-surface-border rounded-xl overflow-hidden">
      {[
        { title: 'New Ticket Alerts', desc: 'When a new conversation is started', email: true, push: true },
        { title: 'Mentions', desc: 'When you are mentioned in a note', email: true, push: true },
        { title: 'Ticket Assignment', desc: 'When a ticket is assigned to you', email: true, push: false },
        { title: 'Weekly Digest', desc: 'Summary of weekly performance stats', email: true, push: false },
        { title: 'Product Updates', desc: 'News about new features', email: false, push: false },
      ].map((item, i) => (
        <div key={i} className="flex items-center justify-between p-6 border-b border-surface-border last:border-0 hover:bg-[#1e293b]/30 transition-colors">
          <div className="flex-1 pr-4">
            <p className="text-sm font-bold text-white">{item.title}</p>
            <p className="text-xs text-slate-400">{item.desc}</p>
          </div>
          <div className="flex items-center gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked={item.email} className="rounded bg-[#111822] border-surface-border text-primary focus:ring-0 w-4 h-4" />
              <span className="text-sm text-slate-300">Email</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" defaultChecked={item.push} className="rounded bg-[#111822] border-surface-border text-primary focus:ring-0 w-4 h-4" />
              <span className="text-sm text-slate-300">Push</span>
            </label>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const BillingSettings = () => (
  <div className="max-w-4xl space-y-8 animate-in fade-in duration-300">
    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">Billing & Plans</h2>
        <p className="text-slate-400">Manage your subscription and payment methods.</p>
      </div>
      <button className="text-primary hover:underline text-sm font-medium">View Pricing Page</button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Current Plan */}
      <div className="md:col-span-2 bg-gradient-to-br from-primary/20 to-purple-600/20 border border-primary/30 rounded-xl p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full">Active</span>
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Pro Plan</h3>
        <div className="flex items-baseline gap-1 mb-6">
          <span className="text-3xl font-black text-white">$49</span>
          <span className="text-slate-300">/month</span>
        </div>
        
        <div className="space-y-3 mb-6">
           <div className="flex justify-between text-sm">
             <span className="text-slate-300">Seats Used</span>
             <span className="text-white font-bold">4 / 10</span>
           </div>
           <div className="w-full bg-surface-dark/50 rounded-full h-2">
             <div className="bg-primary h-2 rounded-full" style={{ width: '40%' }}></div>
           </div>
           
           <div className="flex justify-between text-sm">
             <span className="text-slate-300">AI Credits</span>
             <span className="text-white font-bold">12,450 / 50,000</span>
           </div>
           <div className="w-full bg-surface-dark/50 rounded-full h-2">
             <div className="bg-purple-500 h-2 rounded-full" style={{ width: '25%' }}></div>
           </div>
        </div>

        <div className="flex gap-3">
          <button className="bg-white text-black hover:bg-slate-200 px-4 py-2 rounded-lg text-sm font-bold transition-colors">Change Plan</button>
          <button className="text-white hover:bg-white/10 px-4 py-2 rounded-lg text-sm font-bold transition-colors">Cancel Subscription</button>
        </div>
      </div>

      {/* Payment Method */}
      <div className="bg-surface-dark border border-surface-border rounded-xl p-6 flex flex-col justify-between">
         <div>
           <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Payment Method</h3>
           <div className="flex items-center gap-3 mb-2">
             <div className="w-10 h-7 bg-white rounded flex items-center justify-center">
               <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" className="h-3 object-contain" alt="Visa" />
             </div>
             <span className="text-white font-mono">•••• 4242</span>
           </div>
           <p className="text-xs text-slate-500">Expires 12/2025</p>
         </div>
         <button 
           onClick={() => alert("Billing portal mock opened.")}
           className="w-full mt-4 border border-surface-border hover:bg-surface-border text-slate-300 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
         >
           Update Card
         </button>
      </div>
    </div>

    {/* Invoices */}
    <div className="bg-surface-dark border border-surface-border rounded-xl overflow-hidden">
      <div className="px-6 py-4 border-b border-surface-border">
        <h3 className="text-lg font-bold text-white">Invoice History</h3>
      </div>
      <table className="w-full text-left">
        <thead>
          <tr className="bg-[#111822] text-xs text-slate-400 uppercase tracking-wide">
            <th className="px-6 py-3 font-medium">Date</th>
            <th className="px-6 py-3 font-medium">Amount</th>
            <th className="px-6 py-3 font-medium">Status</th>
            <th className="px-6 py-3 font-medium text-right">Invoice</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-surface-border">
          {[
            { date: 'Oct 01, 2024', amount: '$49.00', status: 'Paid' },
            { date: 'Sep 01, 2024', amount: '$49.00', status: 'Paid' },
            { date: 'Aug 01, 2024', amount: '$49.00', status: 'Paid' },
          ].map((inv, i) => (
            <tr key={i} className="hover:bg-surface-border/30 transition-colors">
              <td className="px-6 py-4 text-sm text-slate-300">{inv.date}</td>
              <td className="px-6 py-4 text-sm text-white font-medium">{inv.amount}</td>
              <td className="px-6 py-4"><span className="text-xs bg-green-500/10 text-green-500 px-2 py-0.5 rounded font-bold">{inv.status}</span></td>
              <td className="px-6 py-4 text-right">
                <button className="text-primary hover:text-white text-sm font-medium flex items-center justify-end gap-1 ml-auto">
                   <span className="material-symbols-outlined text-[16px]">download</span> PDF
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const APISettings = () => {
  const [showKey, setShowKey] = useState(false);
  return (
    <div className="max-w-3xl space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-2xl font-bold text-white mb-1">API & Webhooks</h2>
        <p className="text-slate-400">Developers settings for custom integrations.</p>
      </div>

      <div className="bg-surface-dark border border-surface-border rounded-xl p-6 space-y-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Production API Key</label>
          <div className="flex">
            <input 
              type={showKey ? "text" : "password"} 
              value="sk_live_51J9z...X7q2" 
              readOnly 
              className="flex-1 bg-[#111822] border border-surface-border rounded-l-lg p-2.5 text-slate-400 font-mono text-sm focus:outline-none" 
            />
            <button 
              onClick={() => setShowKey(!showKey)}
              className="bg-surface-border hover:bg-slate-600 text-white px-3 border-l border-[#111822] transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]">{showKey ? 'visibility' : 'visibility_off'}</span>
            </button>
            <button className="bg-surface-border hover:bg-slate-600 text-white px-4 rounded-r-lg border-l border-[#111822] transition-colors">
              <span className="material-symbols-outlined text-[18px]">content_copy</span>
            </button>
          </div>
          <p className="text-xs text-slate-500">Created on Sep 12, 2024</p>
        </div>

        <div className="space-y-2">
           <label className="text-sm font-medium text-slate-300">Webhook URL</label>
           <input type="url" placeholder="https://api.yourdomain.com/webhooks/jhaidify" className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm font-mono" />
           <p className="text-xs text-slate-500">We'll send POST requests to this URL for subscribed events.</p>
        </div>

        <div className="pt-4 border-t border-surface-border">
           <button 
             onClick={() => alert("API Secret regenerated!")}
             className="px-4 py-2 border border-surface-border hover:bg-surface-border text-white text-sm font-bold rounded-lg transition-colors"
           >
             Regenerate API Secret
           </button>
        </div>
      </div>
      
      <div className="bg-surface-dark border border-surface-border rounded-xl p-6">
        <h3 className="text-sm font-bold text-white mb-4">Documentation</h3>
        <div className="flex items-center gap-4">
          <div className="p-3 bg-[#111822] border border-surface-border rounded-lg">
            <span className="material-symbols-outlined text-primary text-2xl">menu_book</span>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">API Reference</p>
            <p className="text-xs text-slate-400">Comprehensive guide to our REST API endpoints.</p>
          </div>
          <button className="text-primary hover:text-white text-sm font-bold flex items-center gap-1">
            View Docs <span className="material-symbols-outlined text-[16px]">open_in_new</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const TeamSettings = () => (
  <div className="max-w-5xl animate-in fade-in duration-300">
    <div className="flex justify-between items-end mb-8 border-b border-surface-border pb-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-2">Team & Agents</h1>
        <p className="text-slate-400">Invite your support team to collaborate and manage permissions.</p>
      </div>
      <button 
        onClick={() => alert("Invitation modal would open here.")}
        className="bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
      >
        <span className="material-symbols-outlined text-[18px]">person_add</span>
        Invite Member
      </button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Members List */}
      <div className="lg:col-span-2 flex flex-col gap-6">
        {/* Filter Tabs */}
        <div className="flex gap-6 border-b border-surface-border">
          <button className="pb-3 border-b-2 border-primary text-white font-bold text-sm">All Members</button>
          <button className="pb-3 border-b-2 border-transparent text-slate-400 hover:text-white font-medium text-sm transition-colors">Active</button>
          <button className="pb-3 border-b-2 border-transparent text-slate-400 hover:text-white font-medium text-sm transition-colors">Pending Invites</button>
        </div>

        {/* Table */}
        <div className="bg-surface-dark border border-surface-border rounded-xl overflow-hidden">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-[#111822] border-b border-surface-border text-xs text-slate-400 uppercase tracking-wide">
                <th className="px-6 py-4 font-semibold">User</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold">Last Active</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {[
                { name: 'Sarah Jenkins', email: 'sarah@jhaidify.com', role: 'Admin', status: 'Active', time: '2 mins ago', roleColor: 'text-purple-400 border-purple-400/30 bg-purple-400/10' },
                { name: 'Michael Chen', email: 'michael@jhaidify.com', role: 'Agent', status: 'Active', time: '1 day ago', roleColor: 'text-blue-400 border-blue-400/30 bg-blue-400/10' },
                { name: 'Jessica Doe', email: 'jessica@jhaidify.com', role: 'Viewer', status: 'Pending', time: 'Invited 2h ago', roleColor: 'text-gray-400 border-gray-400/30 bg-gray-400/10', statusColor: 'bg-amber-500' },
              ].map((user, i) => (
                <tr key={i} className="group hover:bg-[#111822]/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-cover bg-center border border-surface-border" style={{ backgroundImage: `url("https://i.pravatar.cc/150?u=${user.email}")` }}></div>
                      <div>
                        <p className="text-white text-sm font-medium">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full border text-xs font-medium ${user.roleColor}`}>{user.role}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${user.statusColor || 'bg-emerald-500'}`}></div>
                      <span className="text-slate-300 text-sm">{user.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-400 text-sm">{user.time}</td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-white p-1 rounded hover:bg-white/5 transition-colors">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right Column: Invite Panel */}
      <div className="flex flex-col gap-6">
        <div className="bg-surface-dark border border-surface-border rounded-xl p-6 shadow-xl">
          <div className="flex items-center gap-3 mb-4 text-white">
            <div className="p-2 rounded bg-primary/20 text-primary">
              <span className="material-symbols-outlined">person_add</span>
            </div>
            <h3 className="font-bold text-lg">Invite New User</h3>
          </div>
          
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">Email address</label>
              <input className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm" placeholder="colleague@company.com" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">Role</label>
              <select className="w-full bg-[#111822] border border-surface-border rounded-lg p-2.5 text-white focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm appearance-none">
                <option>Agent (Can manage chats)</option>
                <option>Admin (Full Access)</option>
              </select>
            </div>
            <button 
              onClick={() => alert("Invitation sent!")}
              className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-2.5 rounded-lg transition-colors mt-2 flex items-center justify-center gap-2"
            >
              Send Invitation
              <span className="material-symbols-outlined text-sm">send</span>
            </button>
          </div>
        </div>

        <div className="bg-surface-dark border border-surface-border rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-white flex items-center gap-2">
              <span className="material-symbols-outlined text-slate-400">group</span> Seat Usage
            </h3>
            <span className="bg-[#111822] text-white text-xs font-bold px-2 py-1 rounded">4/5 Used</span>
          </div>
          <div className="h-2 w-full bg-[#111822] rounded-full overflow-hidden mb-2">
            <div className="h-full bg-primary" style={{ width: '80%' }}></div>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-400">1 seat remaining</span>
            <a href="#" className="text-primary hover:underline">Upgrade Plan</a>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main Settings Component ---

type SettingsTab = 'general' | 'account' | 'notifications' | 'billing' | 'team' | 'api';

const Settings: React.FC = () => {
  const [activeTab, setActiveTab] = useState<SettingsTab>('team');

  const navItems = [
    { id: 'general', label: 'General', icon: 'settings' },
    { id: 'account', label: 'Account', icon: 'person' },
    { id: 'notifications', label: 'Notifications', icon: 'notifications' },
    { id: 'billing', label: 'Billing', icon: 'credit_card' },
    { id: 'team', label: 'Team Members', icon: 'group' },
    { id: 'api', label: 'API', icon: 'api' },
  ];

  return (
    <div className="flex h-full w-full bg-background-dark overflow-hidden">
      {/* Settings Sidebar */}
      <aside className="w-64 bg-surface-dark border-r border-surface-border hidden md:block shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-6">
            <span className="material-symbols-outlined text-primary text-2xl">tune</span>
            <h2 className="text-lg font-bold text-white">Settings</h2>
          </div>
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <button 
                key={item.id} 
                onClick={() => setActiveTab(item.id as SettingsTab)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors w-full text-left ${
                  activeTab === item.id 
                    ? 'bg-primary/10 text-primary border-l-4 border-primary' 
                    : 'text-slate-400 hover:text-white hover:bg-[#111822] border-l-4 border-transparent'
                }`}
              >
                <span className={`material-symbols-outlined text-[20px] ${activeTab === item.id ? 'icon-filled' : ''}`}>
                  {item.icon}
                </span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-background-dark">
        {activeTab === 'general' && <GeneralSettings />}
        {activeTab === 'account' && <AccountSettings />}
        {activeTab === 'notifications' && <NotificationsSettings />}
        {activeTab === 'billing' && <BillingSettings />}
        {activeTab === 'team' && <TeamSettings />}
        {activeTab === 'api' && <APISettings />}
      </main>
    </div>
  );
};

export default Settings;