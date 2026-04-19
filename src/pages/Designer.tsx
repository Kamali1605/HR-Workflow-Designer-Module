import React, { useRef, useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { Canvas } from '../components/Canvas';
import { PropertiesPanel } from '../components/PropertiesPanel';
import { SandboxModal } from '../components/SandboxModal';
import useStore from '../store';
import { getLayoutedElements } from '../layout';
import { templates } from '../templates';

export const Designer = () => {
  const { nodes, edges, setNodes, setEdges } = useStore();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSandboxOpen, setIsSandboxOpen] = useState(false);
  const [isTemplateMenuOpen, setTemplateMenuOpen] = useState(false);

  const handleSave = () => {
    const data = JSON.stringify({ nodes, edges }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hr-workflow.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleLoad = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const parsed = JSON.parse(content);
        if (parsed.nodes && parsed.edges) {
          setNodes(parsed.nodes);
          setEdges(parsed.edges);
        }
      } catch (error) {
        alert('Error parsing JSON file. Please ensure it is a valid workflow logic file.');
      }
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAutoLayout = () => {
    const layouted = getLayoutedElements(nodes, edges, 'TB');
    setNodes([...layouted.nodes]);
    setEdges([...layouted.edges]);
  };

  const loadTemplate = (templateKey: 'onboarding' | 'leaveApproval') => {
    const data = templates[templateKey];
    
    // Deep clone graph components to avoid Zustand reference collisions
    const clonedNodes = JSON.parse(JSON.stringify(data.nodes));
    const clonedEdges = JSON.parse(JSON.stringify(data.edges));
    const layouted = getLayoutedElements(clonedNodes, clonedEdges, 'LR');
    
    useStore.getState().setSelectedNode(null); // Clear forms explicitly
    setNodes(layouted.nodes);
    setEdges(layouted.edges);
    setTemplateMenuOpen(false);
  };

  return (
    <div className="flex flex-col h-full w-full bg-white overflow-hidden text-gray-800 font-sans tracking-tight relative">
      <header className="h-[70px] bg-white border-b border-gray-200 flex items-center justify-between px-8 shrink-0 shadow-[0_2px_15px_rgba(0,0,0,0.03)] z-20">
        <div className="flex items-center gap-3">
           <h1 className="text-xl font-bold text-slate-800">Workflow Editor</h1>
           <span className="px-2 py-0.5 bg-green-100 text-green-700 border border-green-200 rounded text-xs font-semibold">Active</span>
        </div>
        <div className="flex items-center gap-2.5">
          <input 
            type="file" 
            accept=".json" 
            className="hidden" 
            ref={fileInputRef} 
            onChange={handleLoad} 
          />
          
          <div className="relative">
             <button 
               onClick={() => setTemplateMenuOpen(!isTemplateMenuOpen)}
               className="px-4 py-2 text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 transition-all shadow-sm flex items-center gap-1.5"
             >
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
               Use Templates
             </button>
             
             {isTemplateMenuOpen && (
               <div className="absolute top-12 left-0 w-48 bg-white border border-gray-200 shadow-xl rounded-xl p-2 z-50">
                 <p className="px-3 py-1.5 text-[10px] font-bold text-gray-400 uppercase tracking-widest">Pre-configured setups</p>
                 <button onClick={() => loadTemplate('onboarding')} className="w-full text-left px-3 py-2 text-sm font-bold text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors">Onboarding Flow</button>
                 <button onClick={() => loadTemplate('leaveApproval')} className="w-full text-left px-3 py-2 text-sm font-bold text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 rounded-lg transition-colors">Leave Approval Flow</button>
               </div>
             )}
          </div>
          
          <button 
            onClick={() => useStore.getState().clearCanvas()}
            className="px-4 py-2 text-sm font-bold text-red-600 bg-white border border-red-200 hover:border-red-300 rounded-lg hover:bg-red-50 transition-all shadow-sm"
          >
            Clear Nodes
          </button>
          
          <div className="w-px h-5 bg-gray-200 mx-2"></div>
          
          <button 
            onClick={handleAutoLayout}
            className="px-4 py-2 text-sm font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 rounded-lg hover:bg-indigo-100 transition-all shadow-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
            Auto Layout
          </button>
          
          <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 ml-1">
             <button 
               onClick={() => useStore.getState().undo()}
               className="px-2.5 py-1.5 text-sm font-bold text-slate-500 hover:bg-white hover:text-indigo-600 rounded transition-all hover:shadow-sm"
               title="Undo Action"
             >
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"></path></svg>
             </button>
             <button 
               onClick={() => useStore.getState().redo()}
               className="px-2.5 py-1.5 text-sm font-bold text-slate-500 hover:bg-white hover:text-indigo-600 rounded transition-all hover:shadow-sm"
               title="Redo Action"
             >
               <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 10H11a8 8 0 00-8 8v2M21 10l-6 6m6-6l-6-6"></path></svg>
             </button>
          </div>
          
          <div className="flex bg-slate-100 rounded-lg p-1 border border-slate-200 ml-1">
             <button 
               onClick={() => fileInputRef.current?.click()}
               className="px-4 py-1.5 text-sm font-bold text-slate-600 hover:bg-white hover:text-slate-900 rounded transition-all hover:shadow-sm"
             >
               Load
             </button>
             <button 
               onClick={handleSave}
               className="px-4 py-1.5 text-sm font-bold text-slate-600 hover:bg-white hover:text-slate-900 rounded transition-all hover:shadow-sm"
             >
               Export
             </button>
          </div>
          
          <div className="w-px h-5 bg-gray-200 mx-1"></div>
          
          <button 
            onClick={() => setIsSandboxOpen(true)}
            className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-emerald-500 to-green-600 rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all shadow-md shadow-green-500/20 hover:shadow-green-500/40 border border-green-600/50 hover:-translate-y-0.5"
          >
            Simulate Run
          </button>
        </div>
      </header>
      
      <main className="flex-1 flex overflow-hidden bg-slate-50 relative">
        <Sidebar />
        <div className="flex-1 relative border-r border-slate-200">
           <Canvas />
        </div>
        <PropertiesPanel />
      </main>

      <SandboxModal isOpen={isSandboxOpen} onClose={() => setIsSandboxOpen(false)} />
    </div>
  );
};
