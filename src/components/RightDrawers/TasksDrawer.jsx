import { CheckCircle2, Calendar, Settings, Circle } from 'lucide-react';
import { cn } from '../../utils';

const tasks = [
  { id: 1, text: "Mollit sint ad exercitation ullamco elit velit laboris esse voluptate.", tag: "bug", tagColor: "bg-red-500", date: "21-03-2030", priority: "!!!" },
  { id: 2, text: "Ipsum sint dolore voluptate ea ex dolore laborum aute tempor aliquip ipsum.", tag: "documentation", tagColor: "bg-green-500", date: "27-02-2030", priority: "!!!" },
  { id: 3, text: "In tempor aliqua dolor nulla magna nulla aliqua eu ipsum duis.", tag: "feature", tagColor: "bg-blue-500", date: "28-03-2030", priority: "!!!" },
  { id: 4, text: "Deserunt nisi dolore duis occaecat velit consectetur exercitation mollit sunt in.", tag: "bug", tagColor: "bg-red-500", date: null, priority: "!" },
  { id: 5, text: "Labore fugiat laboris veniam aliqua anim magna enim ad enim anim Lorem commodo pariatur duis.", tag: "discussion", tagColor: "bg-orange-500", date: null, priority: "!!" },
  { id: 6, text: "Voluptate in est dolor voluptate fugiat elit ex.", tag: "feature", tagColor: "bg-blue-500", date: "26-03-2030", priority: "!" },
  { id: 7, text: "Est commodo veniam irure eu pariatur nulla pariatur.", tag: "feature", tagColor: "bg-blue-500", date: "31-03-2030", priority: "!!!" },
  { id: 8, text: "Tempor aliquip eu in consequat esse ex.", tag: "documentation", tagColor: "bg-green-500", date: "07-03-2030", priority: "!!!" },
  { id: 9, text: "Duis nostrud ea aliqua proident adipisicing cupidatat.", tag: "design", tagColor: "bg-indigo-500", date: null, priority: "!!" },
];

export function TasksDrawer({ isOpen, onClose }) {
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
          <h2 className="text-base font-semibold text-slate-800">Tasks</h2>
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
        
        <div className="flex-1 overflow-y-auto p-3 scrollbar-none">
          <ul className="space-y-1">
            {tasks.map((task) => (
              <li key={task.id}>
                <label className="flex w-full items-start gap-3.5 rounded-xl p-3 hover:bg-white/50 transition-colors cursor-pointer group">
                  <div className="pt-0.5 shrink-0">
                    <Circle className="h-[22px] w-[22px] text-slate-300 group-hover:text-blue-500 transition-colors" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm text-slate-700 leading-snug mb-2 pr-2">
                      {task.text}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap text-[11px] font-medium text-slate-500">
                      <span className={cn("px-2 py-0.5 rounded text-[#fff] font-semibold tracking-wide shadow-sm", task.tagColor)}>
                        {task.tag}
                      </span>
                      {task.date && (
                        <>
                          <span className="text-slate-300">-</span>
                          <span>{task.date}</span>
                        </>
                      )}
                      <span className="text-slate-300">-</span>
                      <span className="font-bold text-slate-400 tracking-widest">{task.priority}</span>
                    </div>
                  </div>
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
