import { 
  ShoppingBag, Contact, Earth, KanbanSquare, AtSign, 
  CircleUserRound, FolderClosed, SquareUser, Mail, MessageCircle, 
  CheckCircle, Calendar, PanelTop, Type, FileText, Component, PieChart,
  ChevronRight, ChevronDown
} from 'lucide-react';
import { cn } from '../utils';
import { useState } from 'react';

function SubMenu({ items, isOpen, sidebarHovered }) {
  if (!isOpen || !sidebarHovered) return null;
  return (
    <ul className="ps-10 mt-0.5 space-y-0.5">
      {items.map((item, i) => (
        <li key={i}>
          <a href="#" className="block py-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors">
            {item}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function Sidebar() {
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (name) => {
    setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const menus = [
    { label: "Dashboards", items: [
      { name: "E-Commerce", icon: ShoppingBag, href: "/" },
      { name: "CRM", icon: Contact, href: "/crm" },
      { name: "Analytics", icon: Earth, href: "/analytics" },
      { name: "Project Management", icon: KanbanSquare, href: "/project-management" },
      { name: "Email Marketing", icon: AtSign, href: "/email-marketing" }
    ]},
    { label: "Application Views", items: [
      { name: "User", icon: CircleUserRound, hasSubmenu: true, subItems: ["Profile", "Timeline", "Connection"] },
      { name: "File Manager", icon: FolderClosed, href: "/file-manager" },
      { name: "Contacts", icon: SquareUser, href: "/contacts", active: true },
      { name: "Mail", icon: Mail, href: "/mail" },
      { name: "Messages", icon: MessageCircle, href: "/messages" },
      { name: "Todo Lists", icon: CheckCircle, href: "/todo" },
      { name: "Calendar", icon: Calendar, href: "/calendar" }
    ]},
    { label: "Miscellaneous", items: [
      { name: "Sample Pages", icon: PanelTop, hasSubmenu: true, subItems: ["Invoice", "Pricing Table", "Search Results", "FAQ", "Teams", "Login", "Register", "Forgot Password", "Coming Soon", "Error"] },
      { name: "Content", icon: Type, hasSubmenu: true, subItems: ["Typography", "Icons", "Tables"] },
      { name: "Forms", icon: FileText, href: "/forms" },
      { name: "Components", icon: Component, href: "#" },
      { name: "Charts", icon: PieChart, href: "/charts" }
    ]}
  ];

  return (
    <aside className="group fixed start-0 top-0 z-[12] h-full w-56 -translate-x-full whitespace-nowrap rounded-e-2xl border-white/10 outline-none transition-all duration-300 max-xl:overflow-hidden max-xl:border-r max-xl:shadow-lg max-xl:backdrop-blur-lg xl:translate-x-0 xl:hover:bg-white/40 hover:shadow-lg xl:w-[4.25rem] xl:hover:w-60 xl:hover:border-r xl:hover:border-white/30 xl:hover:backdrop-blur-lg">
      <div className="h-full p-2 overflow-y-auto hidden-scrollbar">
        <div style={{ minWidth: '100%', display: 'table' }}>
          {/* Logo */}
          <a className="m-4 flex items-center" href="/">
            <div className="grid grid-cols-2 gap-0.5 w-7 h-7 shrink-0 me-3">
              <div className="w-3 h-3 rounded-sm bg-blue-500"></div>
              <div className="w-3 h-3 rounded-sm bg-blue-400"></div>
              <div className="w-3 h-3 rounded-sm bg-blue-400"></div>
              <div className="w-3 h-3 rounded-sm bg-blue-500"></div>
            </div>
            <span className="font-semibold text-blue-600 text-lg xl:opacity-0 group-hover:opacity-100 transition-opacity duration-300">Linear Admin</span>
          </a>
          
          {menus.map((section, i) => (
            <div key={i} className="p-1">
              <div className="mb-2 mt-4 ps-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                <span className="xl:opacity-0 group-hover:opacity-100 transition-opacity duration-300">{section.label}</span>
                <span className="hidden xl:block group-hover:hidden -mt-3.5 ps-0.5 text-lg font-medium text-slate-400">···</span>
              </div>
              <ul>
                {section.items.map((item, j) => (
                  <li key={j} className="group/link my-0.5">
                    {item.hasSubmenu ? (
                      <>
                        <button 
                          onClick={() => toggleMenu(item.name)}
                          className={cn(
                            "relative flex w-full items-center px-3 py-2.5 rounded-full transition-colors duration-200 text-sm",
                            "text-slate-600 hover:text-slate-900"
                          )}
                        >
                          <item.icon className="me-3 shrink-0 w-[18px] h-[18px]" strokeWidth={1.75} />
                          <span className="flex-1 text-left xl:opacity-0 group-hover:opacity-100 transition-opacity duration-300">{item.name}</span>
                          <span className="xl:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            {openMenus[item.name] 
                              ? <ChevronDown className="w-4 h-4 text-slate-400" />
                              : <ChevronRight className="w-4 h-4 text-slate-400" />
                            }
                          </span>
                          <i className="absolute inset-px -z-[1] scale-90 rounded-full bg-gradient-to-r from-white/90 to-white/40 opacity-0 outline-none ring-3 ring-white/30 transition-all duration-300 group-hover/link:scale-100 group-hover/link:opacity-100 dark:from-[#0091ff40] dark:to-[#0091ff0d] dark:ring-[#0091ff0d]"></i>
                        </button>
                        <SubMenu items={item.subItems} isOpen={openMenus[item.name]} sidebarHovered={true} />
                      </>
                    ) : (
                      <a href={item.href || "#"} className={cn(
                        "relative flex w-full items-center px-3 py-2.5 rounded-full transition-colors duration-200 text-sm",
                        item.active
                          ? "text-blue-600 font-medium"
                          : "text-slate-600 hover:text-slate-900"
                      )}>
                        <item.icon className="me-3 shrink-0 w-[18px] h-[18px]" strokeWidth={1.75} />
                        <span className="flex-1 xl:opacity-0 group-hover:opacity-100 transition-opacity duration-300">{item.name}</span>
                        {item.active && (
                          <i className="absolute inset-px -z-[1] rounded-full bg-gradient-to-r from-blue-500/15 to-blue-500/5 ring-1 ring-blue-500/10"></i>
                        )}
                        <i className="absolute inset-px -z-[1] scale-90 rounded-full bg-gradient-to-r from-white/90 to-white/40 opacity-0 outline-none ring-3 ring-white/30 transition-all duration-300 group-hover/link:scale-100 group-hover/link:opacity-100 dark:from-[#0091ff40] dark:to-[#0091ff0d] dark:ring-[#0091ff0d]"></i>
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
