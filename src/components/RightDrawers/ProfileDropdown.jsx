import { User, CircleDollarSign, Settings, LogOut } from 'lucide-react';

export function ProfileDropdown({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <>
      {/* Invisible backdrop to detect outside clicks */}
      <div className="fixed inset-0 z-[40]" onClick={onClose} />
      
      {/* Dropdown Box */}
      <div className="absolute right-[4.5rem] top-2 z-[50] w-48 rounded-2xl bg-white/90 p-2 shadow-xl ring-1 ring-black/5 backdrop-blur-xl mb-2">
        <ul className="text-sm font-medium text-slate-700">
          <li>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-100 transition-colors">
              <User className="h-4 w-4" />
              Profile
            </button>
          </li>
          <li>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-100 transition-colors">
              <CircleDollarSign className="h-4 w-4" />
              Billing
            </button>
          </li>
          <li>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-slate-100 transition-colors">
              <Settings className="h-4 w-4" />
              Preferences
            </button>
          </li>
          <div className="my-1 h-px bg-slate-200/50" />
          <li>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-red-600 hover:bg-red-50 transition-colors">
              <LogOut className="h-4 w-4" />
              Logout
            </button>
          </li>
        </ul>
      </div>
    </>
  );
}
