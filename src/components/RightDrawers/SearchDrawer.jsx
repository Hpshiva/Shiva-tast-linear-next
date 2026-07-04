import { Search, Clock, Settings } from 'lucide-react';
import { cn } from '../../utils';

const recentSearches = [
  "Configuration Management Reports",
  "User Activity Log",
  "Performance Insights",
  "Access Control Setup",
  "Data Visualization",
  "System Health Check",
  "Security Reports",
  "User Analytics View",
  "Activity Monitoring",
  "Error Tracking Log"
];

export function SearchDrawer({ isOpen, onClose }) {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-[30] bg-black/5 backdrop-blur-[2px] transition-opacity"
          onClick={onClose}
        />
      )}
      
      {/* Drawer */}
      <div 
        className={cn(
          "fixed top-2 bottom-2 right-[4.5rem] w-[22rem] z-[40] transform transition-transform duration-300 ease-in-out bg-white/70 backdrop-blur-3xl rounded-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.5)] border-[7px] border-transparent flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-[120%] opacity-0 pointer-events-none"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 px-5 border-b border-white/50">
          <h2 className="text-base font-semibold text-slate-800">Search</h2>
          <button className="text-slate-500 hover:text-slate-800 transition-colors">
            <Settings className="h-[18px] w-[18px]" strokeWidth={1.5} />
          </button>
        </div>
        
        {/* Input */}
        <div className="p-4 px-5">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-[18px] w-[18px] text-slate-400" strokeWidth={1.5} />
            <input 
              type="text" 
              placeholder="Type a keyword..." 
              className="w-full rounded-xl bg-white/40 border border-white/60 pl-10 pr-4 py-2 text-sm text-slate-700 focus:outline-none focus:ring-4 focus:ring-white/50 focus:border-white/80 placeholder:text-slate-500 shadow-sm transition-all"
            />
          </div>
        </div>
        
        {/* Recent Searches */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 scrollbar-none">
          <div className="text-xs font-medium text-slate-500 mb-2 px-2 mt-2">Recent Searches</div>
          <ul className="space-y-0.5">
            {recentSearches.map((search, i) => (
              <li key={i}>
                <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-600 hover:bg-white/50 hover:text-slate-900 transition-colors">
                  <Clock className="h-[18px] w-[18px] shrink-0 text-slate-400" strokeWidth={1.5} />
                  <span className="truncate">{search}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
