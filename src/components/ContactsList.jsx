import { contacts } from '../data/mockData';
import { cn } from '../utils';

export function ContactsList({ activeContactId, onSelect }) {
  return (
    <div className="inset-0 flex transform-gpu flex-col transition-transform duration-300 max-md:absolute max-md:group-[.toggled]/content:-translate-x-full md:w-64 xl:w-80 2xl:w-96">
      <header className="flex h-11 shrink-0 items-center px-3 text-headings">
        <div className="flex-1 text-sm font-medium text-slate-700">All Contacts</div>
        <button className="inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm transition-colors hover:bg-white/40 h-9 w-9 p-0 text-slate-500 hover:text-slate-700">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 16 4 4 4-4"/><path d="M7 20V4"/><path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/><path d="M15 14h5l-5 6h5"/></svg>
        </button>
      </header>
      
      <div className="relative overflow-hidden flex-1">
        <div className="h-full w-full overflow-y-auto hidden-scrollbar">
          <div style={{ minWidth: '100%', display: 'table' }}>
            {contacts.map((contact) => (
              <a 
                key={contact.id} 
                onClick={() => onSelect(contact.id)}
                className={cn(
                  "mb-px flex rounded-md px-3 py-2.5 cursor-pointer transition-colors",
                  activeContactId === contact.id ? "bg-[#0091ff]/15" : "hover:bg-[#0091ff]/5"
                )}
              >
                <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full me-3">
                  {contact.hasPhoto && contact.avatar ? (
                    <img src={contact.avatar} alt={contact.name} className="h-full w-full object-cover rounded-full" />
                  ) : (
                    <span className={cn(
                      "flex h-full w-full items-center justify-center rounded-full text-base text-[#fff] font-medium",
                      contact.avatarColor || "bg-[#0091ff]"
                    )}>
                      {contact.letter}
                    </span>
                  )}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="mb-1 text-sm font-medium text-slate-800 truncate">{contact.name}</div>
                  <div className="text-xs text-slate-400 truncate">{contact.email}</div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
