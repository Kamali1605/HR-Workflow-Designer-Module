import { useState } from 'react';
import useStore from '../store';
import { simulateWorkflow } from '../mockApi';

export const SandboxModal = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const { nodes, edges } = useStore();
  const [logs, setLogs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const runTest = async () => {
    setLoading(true);
    setError(null);
    setLogs([]);
    
    // Serialize graph
    const workflowGraph = { nodes, edges };
    
    try {
      const response: any = await simulateWorkflow(workflowGraph);
      setLogs(response.logs);
    } catch (err: any) {
      setError(err.message || 'Simulation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-[600px] max-w-[90vw] overflow-hidden flex flex-col max-h-[85vh]">
        <div className="border-b border-gray-100 px-6 py-4 flex justify-between items-center bg-gray-50">
          <h2 className="text-lg font-bold text-gray-800">Test Workflow Execution</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 focus:outline-none">
             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto flex-1">
           {nodes.length === 0 ? (
             <div className="text-center text-gray-500 py-10">
               Your canvas is empty! Add nodes to simulate.
             </div>
           ) : (
             <>
                <p className="text-sm text-gray-600 mb-4">
                  This sandbox sends your workflow graph to the <code>/simulate</code> mock API endpoint, validating constraints and generating an execution timeline.
                </p>
                
                <button 
                  onClick={runTest}
                  disabled={loading}
                  className="w-full bg-blue-600 text-white font-semibold py-2.5 rounded-lg flex justify-center items-center gap-2 hover:bg-blue-700 transition disabled:opacity-70 shadow-sm"
                >
                   {loading ? (
                     <><svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path></svg> Simulating...</>
                   ) : 'Run Simulation'}
                </button>

                <div className="mt-6 border border-gray-200 rounded-lg bg-gray-50 p-4 min-h-[150px]">
                   <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Execution Log</h3>
                   
                   {error && (
                     <div className="text-red-600 text-sm bg-red-50 p-3 rounded border border-red-100 font-medium whitespace-pre-wrap">
                       {error}
                     </div>
                   )}

                   {!error && logs.length > 0 && (
                     <ul className="space-y-3">
                       {logs.map((log, index) => (
                         <li key={index} className="text-sm text-gray-700 flex items-start gap-2 border-l-2 border-blue-400 pl-3 py-1">
                           <span className="shrink-0 w-2 h-2 rounded-full bg-blue-500 mt-1.5 relative -left-[17px]"></span>
                           <span dangerouslySetInnerHTML={{ __html: log.replace(/\[(.*?)\]/, '<span class="font-bold text-gray-800">[$1]</span>') }} />
                         </li>
                       ))}
                     </ul>
                   )}
                   
                   {!error && logs.length === 0 && !loading && (
                     <div className="text-center text-gray-400 text-sm mt-8 italic">Logs will appear here after run</div>
                   )}
                </div>
             </>
           )}
        </div>
      </div>
    </div>
  );
};
