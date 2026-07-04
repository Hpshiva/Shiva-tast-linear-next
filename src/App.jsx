import { Sidebar } from './components/Sidebar';
import { ContactsSidebar } from './components/ContactsSidebar';
import { ContactsList } from './components/ContactsList';
import { ContactDetail } from './components/ContactDetail';
import { useState, useEffect } from 'react';
import { Search, Info, Settings, CircleEllipsis, Plus, Moon, Sun } from 'lucide-react';
import { ProfileDropdown } from './components/RightDrawers/ProfileDropdown';
import { SearchDrawer } from './components/RightDrawers/SearchDrawer';
import { NotificationDrawer } from './components/RightDrawers/NotificationDrawer';
import { TasksDrawer } from './components/RightDrawers/TasksDrawer';

function App() {
  const [activeContactId, setActiveContactId] = useState(1);
  const [activeRightDrawer, setActiveRightDrawer] = useState(null);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' ||
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);
  
  const toggleDrawer = (drawerName) => {
    setActiveRightDrawer(prev => prev === drawerName ? null : drawerName);
  };

  return (
    <div className="flex h-screen flex-col overflow-hidden text-sm font-sans antialiased">
      {/* Left Main Sidebar */}
      <Sidebar />

      {/* Right Floating Icon Bar */}
      <aside className="fixed bottom-0 z-[9] w-full py-1 max-sm:bg-white/80 sm:end-1 sm:top-2 sm:z-[8] sm:w-16 print:hidden">
        <nav className="flex flex-row-reverse items-center justify-around gap-5 sm:flex-col">
          
          {/* Profile Avatar */}
          <button 
            onClick={() => toggleDrawer('profile')}
            className="inline-flex items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-11 w-11 rounded-full p-0 text-slate-600"
          >
            <img src="https://i.pravatar.cc/100?img=47" alt="Profile" className="h-8 w-8 rounded-full object-cover" />
          </button>

          {/* Language Flag */}
          <button className="hidden sm:flex items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 rounded-full p-0">
            <img src="https://flagcdn.com/w40/gb.png" alt="English" className="h-5 w-5 rounded-full object-cover shadow-sm" />
          </button>
          
          {/* Search */}
          <button 
            onClick={() => toggleDrawer('search')}
            className="inline-flex items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 rounded-full p-0 text-slate-500 hover:text-slate-800"
          >
            <Search className="h-5 w-5" strokeWidth={2} />
          </button>
          
          {/* Notifications (Bell with Ping) */}
          <button 
            onClick={() => toggleDrawer('notifications')}
            className="relative inline-flex items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 rounded-full p-0 text-slate-500 hover:text-slate-800"
          >
            <i className="absolute h-5 w-5 animate-ping rounded-full border border-red-500 duration-1500"></i>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><path d="M19.4 14.9C20.2 16.4 21 17 21 17H3s3-2 3-9c0-3.3 2.7-6 6-6 .7 0 1.3.1 1.9.3"></path><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path><circle cx="18" cy="8" r="3"></circle></svg>
          </button>
          
          {/* Tasks (Check Circle) */}
          <div className="hidden sm:block">
            <button 
              onClick={() => toggleDrawer('tasks')}
              className="inline-flex items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 rounded-full p-0 text-slate-500 hover:text-slate-800"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>
            </button>
          </div>
          
          {/* Theme Toggle (Moon/Sun) */}
          <button 
            onClick={() => setIsDark(!isDark)}
            className="inline-flex relative items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 rounded-full p-0 text-slate-500 hover:text-slate-800"
          >
            {isDark ? (
              <Sun className="h-5 w-5 transition-transform duration-300" strokeWidth={2} />
            ) : (
              <Moon className="h-5 w-5 transition-transform duration-300" strokeWidth={2} />
            )}
          </button>
          
          {/* Mobile Hamburger */}
          <button className="inline-flex sm:hidden items-center justify-center transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 rounded-full p-0 text-slate-500 hover:text-slate-800">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5"><line x1="3" x2="21" y1="6" y2="6"></line><line x1="3" x2="21" y1="12" y2="12"></line><line x1="3" x2="21" y1="18" y2="18"></line></svg>
          </button>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="content flex h-full flex-col overflow-hidden px-3 transition-[padding] duration-300 will-change-[padding] pb-16 sm:pb-3 sm:pe-[4.5rem] xl:ps-[4.5rem]">
        
        {/* Top Header */}
        <header className="z-5 flex h-14 w-full shrink-0 items-center px-3 sm:h-16 print:hidden">
          <h2 className="me-8 font-medium leading-none text-headings">Contacts</h2>
          <div className="relative max-md:hidden lg:w-96">
            <Search className="absolute left-4 top-1/2 w-4 -translate-y-1/2 transform text-slate-400" strokeWidth={2} />
            <input 
              type="search" 
              placeholder="Contacts..." 
              className="h-10 w-full rounded-full border border-border bg-panel pe-10 ps-10 text-sm ring-white/20 placeholder:text-muted focus:border-white/90 focus:ring-3 focus:ring-white/30 outline-none text-primary transition-all" 
            />
            <kbd className="absolute end-4 top-3.5 mt-px flex shrink-0 items-center text-xs text-muted">Ctrl K</kbd>
          </div>
          <i className="ms-auto"></i>
          <div className="ms-4 flex gap-1">
            <button className="gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 p-0 hidden sm:flex text-slate-500 hover:text-slate-700">
              <Info className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            <button className="gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 p-0 hidden sm:flex text-slate-500 hover:text-slate-700">
              <Settings className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
            <button className="inline-flex gap-2 items-center justify-center whitespace-nowrap rounded-md text-sm transition-[background,box-shadow] duration-300 hover:bg-white hover:ring-3 hover:ring-white/30 h-9 w-9 p-0 text-slate-500 hover:text-slate-700">
              <CircleEllipsis className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>
          </div>
          <button className="inline-flex items-center px-4 justify-center whitespace-nowrap text-sm transition-colors bg-transparent h-9 gap-1 rounded-full border-[1.5px] border-current text-blue-500 ring-blue-500/10 hover:ring-3 focus-visible:ring-3 ms-3">
            <Plus className="me-1" size={17} strokeWidth={2} />
            <span className="hidden lg:inline">Create Contact</span>
          </button>
        </header>

        {/* 3-Pane Content Body */}
        <div className="content-body group/content relative flex h-full flex-1 overflow-hidden rounded-2xl border-[7px] border-transparent bg-panel shadow-[0_0_0_1px_var(--color-border)] backdrop-blur-3xl md:gap-5 xl:gap-8">
          <ContactsSidebar />
          <ContactsList activeContactId={activeContactId} onSelect={setActiveContactId} />
          <ContactDetail activeContactId={activeContactId} />
        </div>
      </div>

      {/* Render Drawers */}
      <ProfileDropdown isOpen={activeRightDrawer === 'profile'} onClose={() => setActiveRightDrawer(null)} />
      <SearchDrawer isOpen={activeRightDrawer === 'search'} onClose={() => setActiveRightDrawer(null)} />
      <NotificationDrawer isOpen={activeRightDrawer === 'notifications'} onClose={() => setActiveRightDrawer(null)} />
      <TasksDrawer isOpen={activeRightDrawer === 'tasks'} onClose={() => setActiveRightDrawer(null)} />
    </div>
  );
}

export default App;
