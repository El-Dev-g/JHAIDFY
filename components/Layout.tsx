import React, { useState } from 'react';
import { Outlet, NavLink, useLocation } from 'react-router-dom';

const Layout: React.FC = () => {
  const location = useLocation();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', icon: 'dashboard', path: '/app/dashboard' },
    { name: 'Conversations', icon: 'chat', path: '/app/inbox' },
    { name: 'Bot Studio', icon: 'smart_toy', path: '/app/studio' },
    { name: 'Analytics', icon: 'bar_chart', path: '/app/analytics' },
    { name: 'Settings', icon: 'settings', path: '/app/settings' },
  ];

  return (
    <div className="flex h-screen w-full bg-background-dark text-white overflow-hidden relative">
      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside 
        className={`
          w-64 h-full flex flex-col border-r border-surface-border bg-[#111822] shrink-0 
          fixed md:relative z-50 transition-transform duration-300 ease-out shadow-2xl md:shadow-none
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="p-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-white text-[20px]">smart_toy</span>
            </div>
            <div className="flex flex-col">
              <h1 className="text-white text-base font-bold leading-none tracking-tight">JHAIDIFY</h1>
              <p className="text-slate-400 text-xs mt-1">Admin Console</p>
            </div>
          </div>
          {/* Mobile Close Button */}
          <button 
            onClick={() => setSidebarOpen(false)}
            className="md:hidden text-slate-400 hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group ${
                  isActive
                    ? 'bg-primary text-white'
                    : 'text-slate-400 hover:text-white hover:bg-surface-border'
                }`
              }
            >
              <span className={`material-symbols-outlined ${location.pathname === item.path ? 'icon-filled' : ''}`}>
                {item.icon}
              </span>
              <span className="text-sm font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-surface-border">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-surface-border/50 cursor-pointer transition-colors">
            <div
              className="w-8 h-8 rounded-full bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuSm_Oxim7R17wIhL6Qd-zBa2Z5OyDuG1MyEC7E64_1wwD5dkPdcMppczMGV8KAK2j20JKKNTJszSC6-9v95crEyIY2eevfmlvxVrUkKQ5dJ9dUz54IzVhBgm4Xyns6EyPbG6EPpzUf3-KpH_LDipY7Bwm4wzVzgwxkP7WZL_RuqX-473Fb84q4gn_VUCmFkweDzIvxt7-wHNB_XvK5uJNiyyig4CfQGRYIIa-CqXg_kEhND3oHVDH9M-ucan_6tf6zLq8nHrxxN0z")',
              }}
            ></div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-medium text-white truncate">Alex Morgan</span>
              <span className="text-xs text-slate-400 truncate">alex@jhaidify.com</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden bg-background-dark relative">
        {/* Mobile Header Toggle */}
        <div className="md:hidden h-16 border-b border-surface-border bg-surface-dark flex items-center px-4 shrink-0 gap-3">
             <button 
               onClick={() => setSidebarOpen(true)}
               className="p-2 -ml-2 text-slate-400 hover:text-white rounded-lg hover:bg-white/5"
             >
                <span className="material-symbols-outlined">menu</span>
             </button>
             <span className="font-bold text-white text-lg">Dashboard</span>
        </div>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;