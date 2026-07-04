import { CheckCircle2, Calendar, Settings, DollarSign, User, PenTool, Bug, ShoppingCart, MessageSquare, ShieldAlert } from 'lucide-react';
import { cn } from '../../utils';

const notifications = [
  { id: 1, type: 'sales', icon: DollarSign, color: 'bg-green-500', title: 'New sales order received', time: '10 minutes ago' },
  { id: 2, type: 'user', icon: User, color: 'bg-teal-500', title: 'New user account registered', time: '23 minutes ago' },
  { id: 3, type: 'review', icon: PenTool, color: 'bg-blue-500', title: 'New product review received', time: '48 minutes ago' },
  { id: 4, type: 'review', icon: PenTool, color: 'bg-blue-500', title: 'New product review received', time: '50 minutes ago' },
  { id: 5, type: 'sales', icon: DollarSign, color: 'bg-green-500', title: 'New sales order received', time: '55 minutes ago' },
  { id: 6, type: 'bug', icon: Bug, color: 'bg-red-500', title: 'New issue filed by customer', time: '2 hours ago' },
  { id: 7, type: 'support', icon: ShieldAlert, color: 'bg-cyan-500', title: 'Thread responded and closed', time: '5 hours ago' },
  { id: 8, type: 'cart', icon: ShoppingCart, color: 'bg-amber-500', title: 'Review unpaid orders', time: '2 hours ago' },
  { id: 9, type: 'comment', icon: MessageSquare, color: 'bg-sky-500', title: 'New comment received', time: '3 hours ago' },
  { id: 10, type: 'support', icon: ShieldAlert, color: 'bg-cyan-500', title: 'Thread re-opened by administrator', time: '6 hours ago' },
];

export function NotificationDrawer({ isOpen, onClose }) {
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
          "fixed top-2 bottom-2 right-[4.5rem] w-[26rem] z-[40] transform transition-transform duration-300 ease-in-out bg-white/70 backdrop-blur-3xl rounded-2xl shadow-[0_0_0_1px_rgba(255,255,255,0.5)] border-[7px] border-transparent flex flex-col",
          isOpen ? "translate-x-0" : "translate-x-[120%] opacity-0 pointer-events-none"
        )}
      >
        <div className="flex items-center justify-between p-4 px-5 border-b border-white/50">
          <h2 className="text-base font-semibold text-slate-800">Notifications</h2>
          <div className="flex gap-2">
            <button className="text-slate-500 hover:text-slate-800 h-8 w-8 rounded-full hover:bg-white/60 flex items-center justify-center transition-colors">
              <CheckCircle2 className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            <button className="text-slate-500 hover:text-slate-800 h-8 w-8 rounded-full hover:bg-white/60 flex items-center justify-center transition-colors">
              <Calendar className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            <button className="text-slate-500 hover:text-slate-800 h-8 w-8 rounded-full hover:bg-white/60 flex items-center justify-center transition-colors">
              <Settings className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 scrollbar-none">
          <ul className="space-y-1">
            {notifications.map((notif) => {
              const Icon = notif.icon;
              return (
                <li key={notif.id}>
                  <button className="flex w-full items-start gap-3.5 rounded-xl p-3 hover:bg-white/50 transition-colors text-left relative group">
                    <div className={cn("h-[38px] w-[38px] mt-0.5 shrink-0 rounded-full flex items-center justify-center text-[#fff] shadow-sm", notif.color)}>
                      <Icon className="h-4 w-4" strokeWidth={2.5} />
                    </div>
                    <div className="flex-1 pr-4">
                      <div className="text-sm font-medium text-slate-700 group-hover:text-blue-700 transition-colors leading-tight">
                        {notif.title}
                      </div>
                      <div className="text-[13px] text-slate-500/80 mt-1">{notif.time}</div>
                    </div>
                    <div className="h-1.5 w-1.5 rounded-full bg-blue-500 absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity shadow-[0_0_8px_rgba(59,130,246,0.5)]" />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </>
  );
}
