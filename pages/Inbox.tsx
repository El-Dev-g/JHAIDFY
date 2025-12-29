import React, { useState, useEffect, useRef } from 'react';

type Message = {
  id: string;
  sender: 'user' | 'agent' | 'ai' | 'system';
  text: string;
  time: string;
  meta?: any; // for reasoning or extra info
};

type Conversation = {
  id: string;
  user: string;
  avatar: string;
  lastMessage: string;
  lastTime: string;
  status: 'active' | 'resolved' | 'ai_handling';
  type: 'human_needed' | 'ai_handling' | 'resolved';
  channel: 'web' | 'whatsapp' | 'email';
  messages: Message[];
  unread?: boolean;
};

const initialConversations: Conversation[] = [
  {
    id: '1',
    user: 'Alice Smith',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCHk1U7c_xoqNvhQt-HmErcHaCxLjJimNP-W2EGUcqI2Dvp0q3TvyadZgQV1NqF5m8MGYLCF93mHNU6PEOqfyCPnVWYV-Fh52iPDpKV-SaY7MgdrqNYzrLvr7HyqsTWlj0ptUu_ZZPRjK_slabkgcqdWseK1-k3aEi9fg_yo94KAexJxGDWSxq_bLZJyVd7RHaSKwSucHStaRCpZZ7cW-uwu__DTIxPGf8Iry9mVHZ4OFQr7d0yh4YqVUdt9X1qKfSQVNKIwRvbAXj7',
    lastMessage: "It's been over 7 days. Can I speak to a real person please?",
    lastTime: '2m',
    status: 'active',
    type: 'human_needed',
    channel: 'web',
    messages: [
      { id: 'm1', sender: 'user', text: 'Hi, I have an issue with my recent order #1234. I was supposed to receive a refund last week but I haven\'t seen it in my account yet.', time: '10:23 AM' },
      { id: 'm2', sender: 'ai', text: 'Hello Alice! I can certainly help you check the status of your refund. Let me pull up the details for order #1234.', time: '10:23 AM', meta: { intent: 'Refund Status' } },
      { id: 'm3', sender: 'user', text: 'It\'s been over 7 days. Can I speak to a real person please?', time: '10:24 AM' },
      { id: 'm4', sender: 'system', text: 'User requested human agent. Routing to support queue...', time: '10:24 AM' },
    ]
  },
  {
    id: '2',
    user: 'Sarah Connor',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDLQDbWGix9EnXQwDW_Uyz6Jor3Ek-TITTPW2hEfd96mdXRM0_5PdfIM0OfTfdZJ7aFNhrSbbpSo5xOtosVZy_pH64xvHeK7VRzf9atBDJUgrfu3YZEkQWiEn7PGqANUs8688rccOPXffh-4PiCUTwNcT25ObGuJsQoxCjJKbDRUlYgtUKygsobl8vOXfmeVOdZUZ1P1CnCKQMTT0MgfO7o7ZurnWvwzTE10gVbs8GPLZ3WR9IzJyQ3zAJPFs3kKsirLfww4G3uZ1b5',
    lastMessage: 'Is the Terminator model available?',
    lastTime: '1h',
    status: 'ai_handling',
    type: 'ai_handling',
    channel: 'whatsapp',
    unread: true,
    messages: [
      { id: 's1', sender: 'user', text: 'Hi there', time: '9:00 AM' },
      { id: 's2', sender: 'ai', text: 'Hello! How can I help you today?', time: '9:00 AM' },
      { id: 's3', sender: 'user', text: 'Is the Terminator model available?', time: '9:05 AM' },
      { id: 's4', sender: 'ai', text: 'I am checking our inventory for "Terminator model". Please wait a moment.', time: '9:05 AM' },
    ]
  }
];

const Inbox: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'ai' | 'human'>('all');
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [selectedId, setSelectedId] = useState<string>('1');
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selectedConversation = conversations.find(c => c.id === selectedId) || conversations[0];

  const filteredConversations = conversations.filter(c => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'ai') return c.type === 'ai_handling';
    if (activeFilter === 'human') return c.type === 'human_needed';
    return true;
  });

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [selectedConversation.messages]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: 'agent',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setConversations(prev => prev.map(c => {
      if (c.id === selectedId) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
          lastMessage: `You: ${inputText}`,
          lastTime: 'Just now'
        };
      }
      return c;
    }));

    setInputText('');
  };

  const handleResolve = () => {
    if (window.confirm('Are you sure you want to mark this ticket as resolved?')) {
      setConversations(prev => prev.map(c => {
        if (c.id === selectedId) {
          return {
             ...c, 
             status: 'resolved',
             type: 'resolved',
             messages: [...c.messages, { id: Date.now().toString(), sender: 'system', text: 'Ticket marked as resolved by agent.', time: 'Just now' }]
          };
        }
        return c;
      }));
    }
  };

  const handleTransfer = () => {
    alert("Transfer modal would open here.");
  };

  return (
    <div className="flex h-full w-full overflow-hidden">
      {/* List Column */}
      <div className="w-full md:w-80 lg:w-96 shrink-0 flex flex-col border-r border-surface-border bg-surface-dark z-10">
        <div className="p-4 pb-0 flex flex-col gap-4">
          <h2 className="text-xl font-bold text-white">Inbox</h2>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <span className="material-symbols-outlined text-[20px]">search</span>
            </div>
            <input 
              className="block w-full pl-10 pr-3 py-2.5 border-none rounded-lg bg-background-dark text-white placeholder-slate-500 focus:ring-2 focus:ring-primary text-sm" 
              placeholder="Search tickets, names..." 
              type="text"
            />
          </div>
        </div>
        
        <div className="px-4 mt-4 border-b border-surface-border">
          <div className="flex gap-4 overflow-x-auto no-scrollbar">
            <button 
              onClick={() => setActiveFilter('all')}
              className={`pb-3 border-b-2 text-sm font-bold whitespace-nowrap transition-colors ${activeFilter === 'all' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
            >
              All
            </button>
            <button 
              onClick={() => setActiveFilter('ai')}
              className={`pb-3 border-b-2 text-sm font-bold whitespace-nowrap transition-colors ${activeFilter === 'ai' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
            >
              AI Handling
            </button>
            <button 
              onClick={() => setActiveFilter('human')}
              className={`pb-3 border-b-2 text-sm font-bold whitespace-nowrap transition-colors ${activeFilter === 'human' ? 'border-primary text-primary' : 'border-transparent text-slate-400 hover:text-white'}`}
            >
              Human Needed
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filteredConversations.map(conv => (
            <div 
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`flex gap-3 px-3 py-3 rounded-lg border-l-4 cursor-pointer transition-colors group ${
                selectedId === conv.id 
                  ? 'bg-primary/10 border-primary' 
                  : 'hover:bg-white/5 border-transparent'
              }`}
            >
              <div className="relative shrink-0">
                <div 
                  className="bg-center bg-no-repeat bg-cover rounded-full size-12" 
                  style={{ backgroundImage: `url("${conv.avatar}")` }}
                ></div>
                {conv.type === 'ai_handling' && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-purple-500 items-center justify-center text-[8px] text-white font-bold">AI</span>
                  </span>
                )}
                {conv.status === 'active' && (
                  <div className="absolute -bottom-0.5 -right-0.5 size-3.5 bg-green-500 border-2 border-surface-dark rounded-full"></div>
                )}
              </div>
              <div className="flex flex-col flex-1 min-w-0 justify-center">
                <div className="flex justify-between items-baseline mb-0.5">
                  <p className={`text-sm font-semibold truncate ${selectedId === conv.id ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>{conv.user}</p>
                  <span className={`text-xs whitespace-nowrap ${selectedId === conv.id ? 'text-primary' : 'text-slate-500'}`}>{conv.lastTime}</span>
                </div>
                <p className={`text-sm truncate ${selectedId === conv.id ? 'text-slate-300 font-medium' : 'text-slate-400'}`}>
                  {conv.unread ? <span className="font-bold text-white">{conv.lastMessage}</span> : conv.lastMessage}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-background-dark relative">
        <header className="h-16 shrink-0 border-b border-surface-border bg-surface-dark px-6 flex items-center justify-between shadow-sm z-20">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">{selectedConversation.user}</h2>
                <span className="px-2 py-0.5 bg-blue-900/30 text-blue-300 text-xs rounded font-medium flex items-center gap-1 uppercase">
                  <span className="material-symbols-outlined text-[14px]">public</span> {selectedConversation.channel}
                </span>
                {selectedConversation.status === 'resolved' ? (
                   <span className="px-2 py-0.5 bg-green-900/30 text-green-300 text-xs rounded font-medium flex items-center gap-1">
                    Resolved
                  </span>
                ) : (
                   <span className="px-2 py-0.5 bg-yellow-900/30 text-yellow-300 text-xs rounded font-medium flex items-center gap-1">
                    {selectedConversation.type === 'human_needed' ? 'Human Needed' : 'AI Handling'}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">Order #1234 • Last active {selectedConversation.lastTime}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={handleTransfer}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-surface-border text-white hover:bg-surface-border transition-colors text-sm font-medium"
            >
              <span className="material-symbols-outlined text-[18px]">cached</span> Transfer
            </button>
            <button 
              onClick={handleResolve}
              disabled={selectedConversation.status === 'resolved'}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg transition-colors text-sm font-medium shadow-md ${selectedConversation.status === 'resolved' ? 'bg-surface-border text-slate-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700 text-white shadow-green-900/20'}`}
            >
              <span className="material-symbols-outlined text-[18px]">check_circle</span> {selectedConversation.status === 'resolved' ? 'Resolved' : 'Resolve'}
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex items-center justify-center">
            <span className="text-xs font-medium text-slate-400 bg-surface-border px-3 py-1 rounded-full">Today</span>
          </div>

          {selectedConversation.messages.map((msg) => (
            <React.Fragment key={msg.id}>
              {msg.sender === 'user' && (
                 <div className="flex gap-4">
                  <div 
                    className="bg-center bg-no-repeat bg-cover rounded-full size-10 mt-1 shrink-0" 
                    style={{ backgroundImage: `url("${selectedConversation.avatar}")` }}
                  ></div>
                  <div className="flex flex-col gap-1 max-w-[80%]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-sm font-bold text-white">{selectedConversation.user}</span>
                      <span className="text-xs text-slate-400">{msg.time}</span>
                    </div>
                    <div className="p-4 rounded-2xl rounded-tl-none bg-[#1e293b] text-slate-200 shadow-sm border border-transparent">
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </div>
              )}

              {msg.sender === 'ai' && (
                <div className="flex flex-row-reverse gap-4">
                  <div className="bg-gradient-to-br from-purple-600 to-indigo-600 rounded-full size-10 mt-1 flex items-center justify-center shadow-lg shrink-0">
                    <span className="material-symbols-outlined text-white text-[20px]">smart_toy</span>
                  </div>
                  <div className="flex flex-col gap-1 items-end max-w-[80%]">
                    <div className="flex items-baseline gap-2 flex-row-reverse">
                      <span className="text-sm font-bold text-white">AI Assistant</span>
                      <span className="text-xs text-slate-400">{msg.time}</span>
                    </div>
                    {msg.meta?.intent && (
                      <div className="bg-purple-900/10 border border-purple-800/30 rounded-lg p-2 mb-1 w-full text-xs text-purple-300 flex items-start gap-2">
                        <span className="material-symbols-outlined text-[16px]">psychology</span>
                        <div><span className="font-semibold">Reasoning:</span> Detected intent "{msg.meta.intent}".</div>
                      </div>
                    )}
                    <div className="p-4 rounded-2xl rounded-tr-none bg-[#2e374a] text-slate-100 shadow-sm">
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </div>
              )}

              {msg.sender === 'system' && (
                <div className="flex items-center justify-center py-2">
                  <div className="flex items-center gap-2 px-3 py-1 bg-yellow-900/20 text-yellow-200 rounded text-xs font-medium border border-yellow-900/30">
                    <span className="material-symbols-outlined text-[16px]">info</span>
                    {msg.text}
                  </div>
                </div>
              )}

              {msg.sender === 'agent' && (
                 <div className="flex flex-row-reverse gap-4">
                  <div 
                    className="bg-center bg-no-repeat bg-cover rounded-full size-10 mt-1 shrink-0 border-2 border-primary" 
                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDuSm_Oxim7R17wIhL6Qd-zBa2Z5OyDuG1MyEC7E64_1wwD5dkPdcMppczMGV8KAK2j20JKKNTJszSC6-9v95crEyIY2eevfmlvxVrUkKQ5dJ9dUz54IzVhBgm4Xyns6EyPbG6EPpzUf3-KpH_LDipY7Bwm4wzVzgwxkP7WZL_RuqX-473Fb84q4gn_VUCmFkweDzIvxt7-wHNB_XvK5uJNiyyig4CfQGRYIIa-CqXg_kEhND3oHVDH9M-ucan_6tf6zLq8nHrxxN0z")' }}
                  ></div>
                  <div className="flex flex-col gap-1 items-end max-w-[80%]">
                    <div className="flex items-baseline gap-2 flex-row-reverse">
                      <span className="text-sm font-bold text-white">Alex Morgan</span>
                      <span className="text-xs text-slate-400">{msg.time}</span>
                    </div>
                    <div className="p-4 rounded-2xl rounded-tr-none bg-primary text-white shadow-md">
                      <p className="text-sm leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                </div>
              )}
            </React.Fragment>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-surface-dark border-t border-surface-border shrink-0">
          <div className="flex gap-2 items-end bg-background-dark rounded-xl border border-surface-border p-2 focus-within:ring-1 focus-within:ring-primary transition-all">
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <span className="material-symbols-outlined text-[20px]">attach_file</span>
            </button>
            <textarea 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              className="flex-1 bg-transparent border-0 focus:ring-0 p-2 text-sm text-white placeholder-slate-400 resize-none max-h-32 focus:outline-none" 
              placeholder="Type your reply here..." 
              rows={1}
            ></textarea>
            <button 
              onClick={handleSendMessage}
              className={`p-2 rounded-lg transition-colors flex items-center justify-center ${inputText.trim() ? 'bg-primary hover:bg-primary-dark text-white' : 'bg-surface-border text-slate-500 cursor-not-allowed'}`}
              disabled={!inputText.trim()}
            >
              <span className="material-symbols-outlined text-[20px] -ml-0.5">send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Context Panel (Hidden on mobile) */}
      <div className="w-80 hidden xl:flex flex-col border-l border-surface-border bg-surface-dark shrink-0 overflow-y-auto">
        <div className="p-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">Customer Profile</h3>
          <div className="flex flex-col items-center mb-6">
            <div 
              className="bg-center bg-no-repeat bg-cover rounded-full size-20 mb-3 ring-4 ring-background-dark" 
              style={{ backgroundImage: `url("${selectedConversation.avatar}")` }}
            ></div>
            <h2 className="text-lg font-bold text-white">{selectedConversation.user}</h2>
            <a className="text-sm text-primary hover:underline" href="#">{selectedConversation.user.toLowerCase().replace(' ', '.')}@example.com</a>
          </div>
          
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="p-3 bg-background-dark rounded-lg border border-surface-border">
              <p className="text-xs text-slate-400">LTV</p>
              <p className="text-lg font-bold text-white">$524.00</p>
            </div>
            <div className="p-3 bg-background-dark rounded-lg border border-surface-border">
              <p className="text-xs text-slate-400">Orders</p>
              <p className="text-lg font-bold text-white">12</p>
            </div>
          </div>

          <div className="border-t border-surface-border pt-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">AI Summary</h3>
            <div className="bg-purple-900/20 border border-purple-800/30 rounded-xl p-4">
              <ul className="space-y-2">
                <li className="flex gap-2 text-xs text-slate-200 leading-relaxed">
                  <span className="text-purple-500">•</span> User inquiring about missing refund for Order #1234.
                </li>
                <li className="flex gap-2 text-xs text-slate-200 leading-relaxed">
                  <span className="text-purple-500">•</span> User expressed frustration, requested human.
                </li>
              </ul>
              <div className="mt-3 pt-3 border-t border-purple-800/30 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-400">Sentiment</span>
                <span className="px-2 py-0.5 rounded bg-red-900/40 text-red-300 text-xs font-bold">Frustrated</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inbox;