import { Contact, Heart, Clock, Layers, Trash, FolderClosed, Import, Upload, Printer } from 'lucide-react';
import { cn } from '../utils';

export function ContactsSidebar() {
  const myContacts = [
    { name: "All Contacts", icon: Contact, active: true },
    { name: "Favorites", icon: Heart },
    { name: "Frequently Contacted", icon: Clock },
    { name: "Duplicates", icon: Layers },
    { name: "Deleted Contacts", icon: Trash },
  ];

  const groups = [
    { name: "Most Important", icon: FolderClosed },
    { name: "Work", icon: FolderClosed },
    { name: "Family", icon: FolderClosed },
    { name: "Projects", icon: FolderClosed },
    { name: "Recent Leads", icon: FolderClosed },
  ];

  const actions = [
    { name: "Import", icon: Import },
    { name: "Export", icon: Upload },
    { name: "Print", icon: Printer },
  ];

  return (
    <aside className="h-full w-60 shrink-0 lg:relative lg:translate-x-0 lg:border-none lg:bg-transparent lg:shadow-none">
      <div className="relative overflow-hidden h-full px-3 pt-6 lg:px-1 lg:pt-4">
        <div className="h-full w-full overflow-y-auto hidden-scrollbar">
          <ul>
            {/* My Contacts section header */}
            <li className="mb-1 px-3 pt-1 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              My Contacts
            </li>
            {myContacts.map((item, i) => (
              <li key={i} className="my-0.5">
                <a href="#" className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-full text-sm transition-colors duration-200",
                  item.active
                    ? "text-blue-600 font-medium bg-blue-500/10"
                    : "text-slate-600 hover:text-slate-800 hover:bg-white/30"
                )}>
                  <item.icon className="w-[16px] h-[16px] shrink-0" strokeWidth={1.75} />
                  <span>{item.name}</span>
                </a>
              </li>
            ))}

            {/* Groups section */}
            <li className="mb-1 mt-5 px-3 pt-1 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Groups
            </li>
            {groups.map((item, i) => (
              <li key={i} className="my-0.5">
                <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-slate-800 hover:bg-white/30 transition-colors duration-200">
                  <item.icon className="w-[16px] h-[16px] shrink-0" strokeWidth={1.75} />
                  <span>{item.name}</span>
                </a>
              </li>
            ))}

            {/* Actions section */}
            <li className="mb-1 mt-5 px-3 pt-1 pb-2 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Actions
            </li>
            {actions.map((item, i) => (
              <li key={i} className="my-0.5">
                <a href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-slate-600 hover:text-slate-800 hover:bg-white/30 transition-colors duration-200">
                  <item.icon className="w-[16px] h-[16px] shrink-0" strokeWidth={1.75} />
                  <span>{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
