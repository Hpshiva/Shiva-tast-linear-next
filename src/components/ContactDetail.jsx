import { contacts } from '../data/mockData';
import { Mail, Phone, MapPin, Smartphone, MessageSquare, StickyNote, MoveLeft, Clipboard, SquarePen, MinusCircle } from 'lucide-react';

export function ContactDetail({ activeContactId }) {
  const contact = contacts.find(c => c.id === activeContactId);

  if (!contact) return (
    <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">
      Select a contact to view details
    </div>
  );

  const fields = [
    { label: 'Mobile Phone', value: contact.mobile, icon: Smartphone },
    { label: 'Home Phone', value: contact.home, icon: Phone },
    { label: 'Email Address', value: contact.email, icon: Mail },
    { label: 'Message', value: contact.message, icon: MessageSquare },
    { label: 'Address', value: contact.address, icon: MapPin },
    { label: 'Notes', value: contact.notes, icon: StickyNote },
  ].filter(f => f.value);

  return (
    <div className="flex min-w-0 flex-1 translate-x-full transform-gpu flex-col transition-transform duration-300 group-[.toggled]/content:-translate-x-0 md:translate-x-0">
      {/* Header with Update/Delete */}
      <header className="flex h-11 shrink-0 items-center px-3 text-slate-700">
        <button className="inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm transition-colors hover:bg-white/40 h-9 w-9 p-0 md:hidden">
          <MoveLeft className="h-4 w-4" />
        </button>
        <button className="inline-flex gap-2 items-center px-4 justify-center whitespace-nowrap rounded-md text-sm transition-colors hover:bg-white/40 h-10 ms-auto text-slate-600 hover:text-slate-900">
          <SquarePen className="h-3.5 w-3.5" />
          Update
        </button>
        <button className="inline-flex gap-2 items-center px-4 justify-center whitespace-nowrap rounded-md text-sm transition-colors hover:bg-white/40 h-10 text-slate-600 hover:text-slate-900">
          <MinusCircle className="h-3.5 w-3.5" />
          Delete
        </button>
      </header>
      
      {/* Scrollable content */}
      <div className="relative overflow-hidden flex-1">
        <div className="h-full w-full overflow-y-auto hidden-scrollbar">
          <div style={{ minWidth: '100%', display: 'table' }}>
            {/* Profile Card */}
            <div className="w-full rounded-lg bg-white/35 shadow-[0_0_0_1px_rgba(255,255,255,0.5)] backdrop-blur-sm mx-auto mt-5 block max-w-xl p-2">
              <div className="rounded bg-[#0091ff]/8 p-5 text-center">
                <img 
                  src={contact.avatar || `https://ui-avatars.com/api/?name=${contact.name}&background=0091ff&color=fff&size=200`} 
                  alt={contact.name} 
                  className="mb-3 inline w-32 h-32 rounded-full object-cover shadow-md" 
                />
                <div className="mb-1 font-medium text-slate-800 text-lg">{contact.name}</div>
                {contact.title && <div className="text-slate-500 text-sm">{contact.title}</div>}
              </div>
              
              {/* Fields */}
              <div className="p-3">
                {fields.map((field, i) => (
                  <div key={i} className="flex items-start gap-5">
                    <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full mt-4">
                      <span className="flex h-full w-full items-center justify-center rounded-full bg-[#0091ff]/10 text-[#0091ff]">
                        <field.icon className="h-[18px] w-[18px]" strokeWidth={1.25} />
                      </span>
                    </span>
                    <div className={`flex flex-1 items-start py-4 ${i > 0 ? 'border-t border-slate-200/50' : ''}`}>
                      <div className="flex-1">
                        <div className="text-xs text-slate-400 mb-0.5">{field.label}</div>
                        <div className="text-slate-700 text-sm leading-relaxed">{field.value}</div>
                      </div>
                      <button className="inline-flex gap-2 items-center justify-center rounded-md text-sm transition-colors hover:bg-white/50 h-9 w-9 p-0 text-slate-400 hover:text-slate-600 shrink-0">
                        <Clipboard className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
