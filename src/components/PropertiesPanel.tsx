import { useEffect, useState } from 'react';
import useStore from '../store';
import { getAutomations } from '../mockApi';

export const PropertiesPanel = () => {
  const selectedNode = useStore((state) => state.selectedNode);
  const updateNodeData = useStore((state) => state.updateNodeData);
  
  const [automations, setAutomations] = useState<any[]>([]);

  useEffect(() => {
    if (selectedNode?.type === 'automated') {
      getAutomations().then((data: any) => setAutomations(data));
    }
  }, [selectedNode?.type]);

  if (!selectedNode) {
    return (
      <aside className="w-[360px] border-l border-gray-200 bg-white p-6 flex flex-col flex-shrink-0 shadow-[-4px_0_24px_rgba(0,0,0,0.03)] z-10 relative">
        <div className="text-center text-gray-400 mt-32 flex flex-col items-center">
          <div className="bg-gray-50 p-4 rounded-full mb-4 border border-gray-100 shadow-sm">
             <svg className="w-10 h-10 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
             </svg>
          </div>
          <p className="font-extrabold text-gray-600 text-lg">No Item Selected</p>
          <p className="text-sm mt-1 text-gray-500 max-w-[200px] leading-relaxed">Select any active node on the canvas to configure dynamic properties.</p>
        </div>
      </aside>
    );
  }

  const { id, type, data } = selectedNode;

  const handleChange = (key: string, value: any) => {
    updateNodeData(id, { config: { ...data.config, [key]: value } });
  };

  const handleParamChange = (actionId: string, paramKey: string, value: string) => {
    const params = data.config?.params || {};
    handleChange('params', { ...params, [actionId]: { ...params[actionId], [paramKey]: value } });
  };

  const renderProperties = () => {
    switch (type) {
      case 'start':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Title</label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all font-medium text-gray-800"
                value={data.config?.title || ''}
                placeholder="e.g. Employee Trigger"
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Metadata (Key-Value pairs)</label>
              <textarea 
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all text-xs font-mono"
                value={data.config?.metadata || ''}
                placeholder="department: Engineering&#10;type: Onboarding"
                onChange={(e) => handleChange('metadata', e.target.value)}
                rows={5}
              />
            </div>
          </div>
        );

      case 'task':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title <span className="text-red-500">*</span></label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all font-medium text-gray-800"
                value={data.config?.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
              <textarea 
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                value={data.config?.description || ''}
                onChange={(e) => handleChange('description', e.target.value)}
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Assignee</label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                value={data.config?.assignee || ''}
                placeholder="e.g. IT Helpdesk"
                onChange={(e) => handleChange('assignee', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Due Date</label>
              <input 
                type="date"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-sm"
                value={data.config?.dueDate || ''}
                onChange={(e) => handleChange('dueDate', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Custom Fields (Key-Value)</label>
              <textarea 
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all text-xs font-mono"
                value={data.config?.customFields || ''}
                placeholder="priority: high&#10;department: HR"
                onChange={(e) => handleChange('customFields', e.target.value)}
                rows={3}
              />
            </div>
          </div>
        );

      case 'approval':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all font-medium text-gray-800"
                value={data.config?.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Approver Role</label>
              <select 
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-sm"
                value={data.config?.approverRole || ''}
                onChange={(e) => handleChange('approverRole', e.target.value)}
              >
                <option value="">Select Defined Role...</option>
                <option value="Manager">Manager</option>
                <option value="HRBP">HR Business Partner</option>
                <option value="Director">Director</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Auto-Approve Threshold (Days)</label>
              <input 
                type="number"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all text-sm"
                value={data.config?.threshold || ''}
                placeholder="e.g. 3"
                onChange={(e) => handleChange('threshold', e.target.value)}
              />
            </div>
          </div>
        );

      case 'automated':
        const selectedAction = automations.find(a => a.id === data.config?.action);
        
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all font-medium text-gray-800"
                value={data.config?.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5 flex items-center gap-2">
                 Action Route 
                 <span className="text-[10px] font-bold bg-gray-200 text-gray-600 px-1.5 rounded uppercase">Mock API</span>
              </label>
              {automations.length === 0 ? (
                 <p className="text-xs text-yellow-600 font-medium italic animate-pulse">Loading fetched actions...</p>
              ) : (
                <select 
                  className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all text-sm"
                  value={data.config?.action || ''}
                  onChange={(e) => handleChange('action', e.target.value)}
                >
                  <option value="">Select Integrated Action...</option>
                  {automations.map(act => (
                    <option key={act.id} value={act.id}>{act.label}</option>
                  ))}
                </select>
              )}
            </div>
            
            {/* Dynamic Params Injection Feature  */}
            {selectedAction && (
              <div className="bg-yellow-50/50 p-4 rounded-xl border-[1.5px] border-yellow-200 space-y-4">
                <p className="text-xs font-extrabold text-yellow-700 uppercase tracking-widest flex items-center gap-1.5">
                   <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                   Dynamic Parameters
                </p>
                {selectedAction.params.map((param: string) => (
                  <div key={param}>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5 capitalize">{param}</label>
                    <input 
                      type="text"
                      className="w-full border-yellow-200 rounded-md shadow-[0_1px_2px_rgba(0,0,0,0.03)] border p-2 text-sm focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 font-mono"
                      value={data.config?.params?.[selectedAction.id]?.[param] || ''}
                      onChange={(e) => handleParamChange(selectedAction.id, param, e.target.value)}
                    />
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex items-center gap-2 pt-2 ml-1">
              <input 
                type="checkbox"
                id="summaryFlag"
                checked={data.config?.summaryFlag || false}
                onChange={(e) => handleChange('summaryFlag', e.target.checked)}
                className="rounded border-gray-300 text-yellow-600 focus:ring-yellow-500 w-4 h-4 cursor-pointer"
              />
              <label htmlFor="summaryFlag" className="text-sm font-semibold text-gray-700 cursor-pointer">Include in System Summary</label>
            </div>
          </div>
        );

      case 'end':
        return (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all font-medium text-gray-800"
                value={data.config?.title || ''}
                onChange={(e) => handleChange('title', e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Status Message</label>
              <input 
                type="text"
                className="w-full border-gray-300 rounded-lg shadow-sm border p-2.5 bg-gray-50 focus:bg-white focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all font-mono text-xs"
                value={data.config?.endMessage || ''}
                placeholder="Workflow execution terminated successfully"
                onChange={(e) => handleChange('endMessage', e.target.value)}
              />
            </div>
          </div>
        );

      default:
        return <div>Unknown property type</div>;
    }
  };

  return (
    <aside className="w-[360px] border-l border-gray-200 bg-white p-6 flex flex-col flex-shrink-0 z-10 relative overflow-hidden">
      <div className="mb-6 pb-4 border-b border-gray-100 flex justify-between items-start shrink-0">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Configuration</h2>
          <p className="text-[11px] uppercase tracking-widest text-blue-600 font-extrabold mt-1.5 bg-blue-50/80 w-fit px-2 py-0.5 rounded shadow-sm border border-blue-100">
            {data.label}
          </p>
        </div>
        <button 
          onClick={() => useStore.getState().deleteNode(id)}
          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors border border-transparent shadow-[0_0_0_transparent] hover:border-red-100 group relative"
          title="Delete Node"
        >
          <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>
      <div className="overflow-y-auto flex-1 pr-1 pb-10">
        {renderProperties()}
      </div>
    </aside>
  );
};
