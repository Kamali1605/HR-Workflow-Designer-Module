import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { FaPlayCircle, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import { useDashboardStats } from '../hooks/useDashboardStats';

export const Dashboard = () => {
  const { data, loading, isOffline } = useDashboardStats(5000);

  if (loading) return <div className="flex-1 bg-slate-50 flex justify-center items-center"><div className="w-10 h-10 border-4 text-indigo-500 border-t-transparent rounded-full animate-spin"></div></div>;

  return (
    <div className="flex-1 bg-slate-50/50 overflow-y-auto p-10 font-sans">
       <header className="mb-10 flex justify-between items-end">
         <div>
           <h1 className="text-3xl font-bold text-slate-900 flex gap-3 items-center">
             Overview 
             {isOffline ? (
                <span className="bg-red-100 text-red-600 px-2 py-0.5 rounded-md text-[10px] uppercase font-bold tracking-wider border border-red-200">Offline</span>
             ) : (
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></span>
             )}
           </h1>
           <p className="text-slate-500 mt-2 text-sm max-w-2xl">
             View recent metrics and workflow activity.
             {isOffline && <span className="text-red-500 ml-1">Please start the backend server to see live data.</span>}
           </p>
         </div>
       </header>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
         <div className="bg-white rounded-2xl p-6 border-b-4 border-blue-500 shadow-sm flex items-center justify-between">
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Active Workflows</p>
             <p className="text-4xl font-bold text-slate-800 mt-2">{data.metrics?.activeEngines?.toLocaleString() || 0}</p>
           </div>
           <div className="w-14 h-14 rounded-xl bg-blue-50 text-blue-500 flex justify-center items-center text-2xl">
             <FaPlayCircle />
           </div>
         </div>
         <div className="bg-white rounded-2xl p-6 border-b-4 border-emerald-500 shadow-sm flex items-center justify-between">
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Completed Today</p>
             <p className="text-4xl font-bold text-slate-800 mt-2">{data.metrics?.completedToday?.toLocaleString() || 0}</p>
           </div>
           <div className="w-14 h-14 rounded-xl bg-emerald-50 text-emerald-500 flex justify-center items-center text-2xl">
             <FaCheckCircle />
           </div>
         </div>
         <div className="bg-white rounded-2xl p-6 border-b-4 border-orange-500 shadow-sm flex items-center justify-between">
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Exceptions</p>
             <p className="text-4xl font-bold text-slate-800 mt-2">{data.metrics?.exceptions || 0}</p>
           </div>
           <div className="w-14 h-14 rounded-xl bg-orange-50 text-orange-500 flex justify-center items-center text-2xl">
             <FaExclamationTriangle />
           </div>
         </div>
       </div>

       <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mb-10">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-slate-800">Activity Chart</h2>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#10b981]"></span><span className="text-xs text-slate-500">Completed</span></div>
              <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-[#6366f1]"></span><span className="text-xs text-slate-500">Active</span></div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data.chartData || []} margin={{ top: 10, right: 30, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorActive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dx={-10} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <Tooltip contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} cursor={{ stroke: '#cbd5e1', strokeWidth: 1, strokeDasharray: '3 3' }} />
                <Area type="monotone" dataKey="active" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorActive)" />
                <Area type="monotone" dataKey="completed" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorCompleted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
       </div>
    </div>
  );
};
