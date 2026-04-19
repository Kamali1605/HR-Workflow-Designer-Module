import { useEffect, useState } from 'react';
import { getAutomations } from '../mockApi';
import { FaBolt, FaHdd, FaLink, FaServer, FaCheckCircle, FaCode, FaPaperPlane } from 'react-icons/fa';

export const Automations = () => {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [ping, setPing] = useState(0);

  const [selectedIntegration, setSelectedIntegration] = useState<any>(null);
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [testState, setTestState] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [testResponse, setTestResponse] = useState<string>('');

  useEffect(() => {
    const start = performance.now();
    getAutomations().then((res: any) => {
      setData(res);
      setPing(Math.round(performance.now() - start));
      setLoading(false);
      
      if (res.length > 0) {
         setSelectedIntegration(res[0]);
         const initialForm: Record<string, string> = {};
         res[0].params.forEach((p: string) => initialForm[p] = '');
         setFormValues(initialForm);
      }
    });
  }, []);

  const handleSelectIntegration = (item: any) => {
    setSelectedIntegration(item);
    setTestState('idle');
    setTestResponse('');
    
    const newForm: Record<string, string> = {};
    item.params.forEach((p: string) => newForm[p] = '');
    setFormValues(newForm);
  };

  const handleLiveDispatch = async () => {
    if (!selectedIntegration) return;
    setTestState('running');
    setTestResponse('Sending request...');
    
    try {
      const start = performance.now();
      const response = await fetch(`http://localhost:3001/api/action/${selectedIntegration.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formValues)
      });
      
      const payload = await response.json();
      const delay = Math.round(performance.now() - start);

      if (response.ok && payload.status === 'success') {
        setTestState('success');
        setTestResponse(`[${delay}ms]\n${payload.serverTrace}`);
      } else {
        setTestState('error');
        setTestResponse('Server returned an unexpected response.');
      }
    } catch (err: any) {
      setTestState('error');
      setTestResponse(`Fetch failed. Is the backend running? (${err.message})`);
    }
  };

  return (
    <div className="flex-1 bg-slate-50/50 overflow-y-auto font-sans text-slate-800 pb-20">
       <div className="bg-[#1e293b] px-10 pt-12 pb-24 rounded-b-[2rem] shadow relative overflow-hidden shrink-0">
          <header className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="px-3 py-1 bg-slate-800 text-slate-300 border border-slate-700 rounded-md text-xs font-medium flex items-center gap-2">
                 <FaServer /> Backend Connected
              </span>
              <span className="px-3 py-1 bg-slate-800 text-emerald-400 border border-slate-700 rounded-md text-xs font-medium flex items-center gap-1.5">
                 <FaCheckCircle /> Ping: {loading ? '...' : ping}ms
              </span>
            </div>
            
            <h1 className="text-3xl font-bold text-white">Test Integrations</h1>
            <p className="text-slate-400 mt-3 text-sm max-w-2xl leading-relaxed">
              Select a mock API integration below to test how it responds. The fields dynamically adapt based on the JSON requirements of the endpoint.
            </p>
          </header>
       </div>

       {loading ? (
          <div className="w-full flex justify-center py-20 -mt-10 relative z-20">
             <div className="w-10 h-10 border-4 border-slate-200 border-t-indigo-500 rounded-full animate-spin"></div>
          </div>
       ) : (
         <div className="px-10 -mt-10 relative z-20">
           <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
             
             {/* Left Column */}
             <div className="space-y-6">
               <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 ml-2">
                 Available Actions
               </h2>
               
               <div className="grid grid-cols-1 gap-4">
                 {data.map(item => (
                   <div 
                      key={item.id} 
                      onClick={() => handleSelectIntegration(item)}
                      className={`bg-white rounded-xl border transition-all cursor-pointer p-5 flex items-center gap-5 ${selectedIntegration?.id === item.id ? 'border-indigo-400 shadow-md ring-1 ring-indigo-100' : 'border-slate-200 hover:border-indigo-200 hover:shadow'}`}
                   >
                     <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl shrink-0 ${selectedIntegration?.id === item.id ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-50'}`}>
                        {item.id.includes('email') ? <FaBolt /> : item.id.includes('doc') ? <FaHdd /> : item.id.includes('webhook') ? <FaServer /> : <FaLink />}
                     </div>
                     
                     <div className="flex-1">
                       <h3 className="text-base font-bold text-slate-800">{item.label}</h3>
                       <div className="flex items-center gap-2 mt-1">
                         <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-bold uppercase">POST</span>
                         <code className="text-xs text-slate-500 font-mono">/api/action/{item.id}</code>
                       </div>
                     </div>
                   </div>
                 ))}
               </div>
             </div>

             {/* Right Column */}
             <div className="pt-8 xl:pt-0">
               {selectedIntegration ? (
                 <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden sticky top-8">
                   <div className="px-6 py-5 border-b border-slate-100 bg-slate-50">
                       <h2 className="text-lg font-bold text-slate-800">Test Request</h2>
                       <p className="text-sm text-slate-500 mt-1">Configure parameters for {selectedIntegration.label}</p>
                   </div>
                   
                   <div className="p-6 space-y-5">
                      {selectedIntegration.params.map((paramKey: string) => (
                        <div key={paramKey} className="flex flex-col gap-1.5">
                          <label className="text-sm font-medium text-slate-700 capitalize">
                             {paramKey}
                          </label>
                          <input 
                             type="text"
                             value={formValues[paramKey] || ''}
                             onChange={(e) => setFormValues({ ...formValues, [paramKey]: e.target.value })}
                             placeholder={`Enter ${paramKey}`}
                             className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-sm text-slate-800"
                          />
                        </div>
                      ))}
                      
                      <div className="pt-4">
                        <button 
                          onClick={handleLiveDispatch}
                          disabled={testState === 'running'}
                          className="w-full py-2.5 flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors disabled:opacity-50"
                        >
                          {testState === 'running' ? 'Sending...' : 'Send POST Request'}
                        </button>
                      </div>
                      
                      {/* Log Panel */}
                      <div className="mt-4">
                         <h3 className="text-xs font-bold text-slate-500 uppercase mb-2">Response Output</h3>
                         <div className="bg-slate-900 p-4 rounded-lg min-h-[100px] text-sm font-mono text-slate-300 whitespace-pre-wrap">
                            {testState === 'idle' && (
                               <span className="text-slate-500">Wait for request...</span>
                            )}
                            {testState === 'running' && (
                               <span className="text-slate-400">Loading...</span>
                            )}
                            {testState === 'success' && (
                               <span className="text-emerald-400">{testResponse}</span>
                            )}
                            {testState === 'error' && (
                               <span className="text-red-400">{testResponse}</span>
                            )}
                         </div>
                      </div>
                   </div>
                 </div>
               ) : (
                 <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-slate-200 border-dashed p-10 text-center text-slate-400">
                    <p className="font-medium">Select an Integration</p>
                 </div>
               )}
             </div>

           </div>
         </div>
       )}
    </div>
  );
};
