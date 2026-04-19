import { NavLink } from 'react-router-dom';
import { FaHome, FaProjectDiagram, FaCogs } from 'react-icons/fa';

export const Navigation = () => {
  const routes = [
    { path: '/', icon: <FaHome size={18} />, label: 'Dashboard' },
    { path: '/designer', icon: <FaProjectDiagram size={18} />, label: 'Workflow Designer' },
    { path: '/automations', icon: <FaCogs size={18} />, label: 'Integrations API' },
  ];

  return (
    <nav className="w-[280px] h-screen bg-[#0b1121] text-slate-300 flex flex-col shrink-0 overflow-y-auto">
      <div className="h-20 flex items-center px-8 border-b border-white/5 shrink-0">
        <div className="flex gap-3 items-center w-full">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-blue-500 flex justify-center items-center text-white shadow-lg shadow-indigo-500/30 font-black text-xl">
             T
          </div>
          <span className="font-extrabold text-white text-xl tracking-tight leading-none">Tredence<br/><span className="text-indigo-400 text-sm font-medium">Enterprise Hub</span></span>
        </div>
      </div>

      <div className="flex-1 py-8 px-5 space-y-2">
        <p className="px-3 text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Core Modules</p>
        {routes.map(route => (
          <NavLink 
            key={route.path}
            to={route.path}
            className={({ isActive }) => `flex items-center gap-3.5 px-4 py-3.5 rounded-xl transition-all duration-300 font-semibold ${isActive ? 'bg-indigo-600/10 text-indigo-400' : 'hover:bg-white/5 hover:text-white'}`}
          >
            {route.icon}
            {route.label}
          </NavLink>
        ))}
      </div>

      <div className="p-6 border-t border-white/5 bg-black/20 m-4 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-slate-800 border-2 border-indigo-500/50 flex justify-center items-center overflow-hidden shrink-0 filter drop-shadow">
             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=HRAdmin" alt="avatar" className="w-full h-full object-cover"/>
          </div>
          <div className="truncate">
            <p className="text-sm font-bold text-white leading-none truncate">HR Supervisor</p>
            <p className="text-[11px] text-slate-400 mt-1 truncate">tredence.admin@sys.local</p>
          </div>
        </div>
      </div>
    </nav>
  );
};
