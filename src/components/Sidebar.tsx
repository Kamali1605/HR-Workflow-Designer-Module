import React from 'react';
import { FaPlay, FaUserCheck, FaCheckDouble, FaBolt, FaStop } from 'react-icons/fa';

const nodeTypes = [
  { type: 'start', label: 'Start Node', description: 'Entry point structure', icon: <FaPlay className="text-green-500" />, borderColor: 'hover:border-green-400 hover:shadow-green-100' },
  { type: 'task', label: 'Task Node', description: 'Human intervention tasks', icon: <FaUserCheck className="text-blue-500" />, borderColor: 'hover:border-blue-400 hover:shadow-blue-100' },
  { type: 'approval', label: 'Approval Node', description: 'Multi-layer authentications', icon: <FaCheckDouble className="text-purple-500" />, borderColor: 'hover:border-purple-400 hover:shadow-purple-100' },
  { type: 'automated', label: 'Automated Step', description: 'Background systemic triggers', icon: <FaBolt className="text-yellow-500" />, borderColor: 'hover:border-yellow-400 hover:shadow-yellow-100' },
  { type: 'end', label: 'End Node', description: 'Finalize execution path', icon: <FaStop className="text-red-500" />, borderColor: 'hover:border-red-400 hover:shadow-red-100' },
];

export const Sidebar = () => {
  const onDragStart = (event: React.DragEvent, nodeType: string, label: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType);
    event.dataTransfer.setData('application/reactflow-label', label);
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <aside className="w-[300px] border-r border-gray-200 bg-white flex flex-col p-6 flex-shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.03)] z-10 relative">
      <div className="mb-6 border-b border-gray-100 pb-5">
        <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">Node Palette</h1>
        <p className="text-xs text-gray-400 mt-1.5 uppercase font-bold tracking-widest flex items-center gap-1.5">
           <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 11V7a5 5 0 0110 0v4m-5 9l-4-4m4 4l4-4m-4 4V3"></path></svg>
           Drag items to initiate
        </p>
      </div>
      <div className="flex-1 overflow-y-auto pr-1">
        <div className="space-y-4">
          {nodeTypes.map((node) => (
            <div
              key={node.type}
              className={`p-4 border-[2px] border-gray-100 rounded-2xl bg-white shadow-sm cursor-grab ${node.borderColor} transition-all duration-300 group hover:-translate-y-0.5`}
              onDragStart={(event) => onDragStart(event, node.type, node.label)}
              draggable
            >
               <div className="flex items-center gap-3">
                  <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-white transition-colors border border-gray-100">
                     {node.icon}
                  </div>
                  <div>
                    <div className="font-extrabold text-gray-800 text-sm">{node.label}</div>
                    <div className="text-[11px] text-gray-500 font-medium mt-0.5 leading-snug">{node.description}</div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};
