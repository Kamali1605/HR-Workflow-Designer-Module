import { Handle, Position } from 'reactflow';
import { FaPlay, FaUserCheck, FaCheckDouble, FaBolt, FaStop } from 'react-icons/fa';

const NodeWrapper = ({ title, icon, selected, children, typeClass = 'border-gray-200', headerBg = 'bg-gray-50' }: any) => (
  <div className={`rounded-xl border-[2.5px] bg-white shadow-md hover:shadow-xl min-w-[250px] max-w-[320px] overflow-hidden transition-all duration-200 ${selected ? `border-blue-500 shadow-2xl ring-4 ring-blue-50 scale-[1.02]` : typeClass}`}>
    <div className={`${headerBg} px-4 py-3 border-b flex items-center justify-between`}>
      <div className="flex items-center gap-3">
        <div className="p-1.5 bg-white/80 rounded-md shadow-sm ring-1 ring-white/50 backdrop-blur-sm">
           {icon}
        </div>
        <span className="font-extrabold text-gray-800 text-sm tracking-wide truncate">{title}</span>
      </div>
    </div>
    <div className="p-4 bg-white text-sm text-gray-600 space-y-2 relative">
      {children}
    </div>
  </div>
);

export const StartNode = ({ data, selected }: any) => {
  return (
    <>
      <NodeWrapper title={data.config?.title || data.label} icon={<FaPlay className="text-green-600" />} selected={selected} typeClass="border-green-300" headerBg="bg-gradient-to-r from-green-100 to-green-50 border-green-200">
        <div className="text-xs font-semibold text-green-700 bg-green-50 rounded px-2 py-1 w-fit border border-green-100">Workflow Entry Point</div>
      </NodeWrapper>
      <Handle type="source" position={Position.Right} className="w-3.5 h-3.5 bg-green-500 border-2 border-white shadow-sm" />
    </>
  );
};

export const TaskNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} className="w-3.5 h-3.5 bg-blue-500 border-2 border-white shadow-sm" />
      <NodeWrapper title={data.config?.title || data.label} icon={<FaUserCheck className="text-blue-600" />} selected={selected} typeClass="border-blue-300" headerBg="bg-gradient-to-r from-blue-100 to-blue-50 border-blue-200">
         <div className="space-y-1">
            <div className="font-semibold text-gray-700 truncate text-[13px]">{data.config?.assignee ? `Assignee: ${data.config.assignee}` : 'Unassigned Route'}</div>
            {data.config?.dueDate && <div className="text-[11px] font-bold text-red-600 bg-red-50/50 px-2 py-0.5 rounded-full w-fit">Due: {data.config.dueDate}</div>}
         </div>
      </NodeWrapper>
      <Handle type="source" position={Position.Right} className="w-3.5 h-3.5 bg-blue-500 border-2 border-white shadow-sm" />
    </>
  );
};

export const ApprovalNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} className="w-3.5 h-3.5 bg-purple-500 border-2 border-white shadow-sm" />
      <NodeWrapper title={data.config?.title || data.label} icon={<FaCheckDouble className="text-purple-600" />} selected={selected} typeClass="border-purple-300" headerBg="bg-gradient-to-r from-purple-100 to-purple-50 border-purple-200">
         <div className="text-xs text-purple-800 font-bold bg-purple-100 shadow-inner rounded-md px-2.5 py-1.5 inline-block truncate w-fit max-w-full">
            Role: {data.config?.approverRole || 'Manager'}
         </div>
         {data.config?.threshold && <div className="text-[11px] font-medium text-gray-400 mt-1">Auto-approve: {data.config.threshold} days</div>}
      </NodeWrapper>
      <Handle type="source" position={Position.Right} className="w-3.5 h-3.5 bg-purple-500 border-2 border-white shadow-sm" />
    </>
  );
};

export const AutomatedNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} className="w-3.5 h-3.5 bg-yellow-500 border-2 border-white shadow-sm" />
      <NodeWrapper title={data.config?.title || data.label} icon={<FaBolt className="text-yellow-600" />} selected={selected} typeClass="border-yellow-400" headerBg="bg-gradient-to-r from-yellow-100 to-yellow-50 border-yellow-200">
        <div className="text-xs font-mono font-medium text-yellow-800 bg-yellow-50 border border-yellow-200 px-2.5 py-1 rounded w-fit truncate max-w-full">
          {data.config?.action ? `⚙️ ${data.config.action}` : '⚙️ No Action Linked'}
        </div>
      </NodeWrapper>
      <Handle type="source" position={Position.Right} className="w-3.5 h-3.5 bg-yellow-500 border-2 border-white shadow-sm" />
    </>
  );
};

export const EndNode = ({ data, selected }: any) => {
  return (
    <>
      <Handle type="target" position={Position.Left} className="w-3.5 h-3.5 bg-red-500 border-2 border-white shadow-sm" />
      <NodeWrapper title={data.config?.title || data.label} icon={<FaStop className="text-red-500" />} selected={selected} typeClass="border-red-300" headerBg="bg-gradient-to-r from-red-100 to-red-50 border-red-200">
        <div className="text-sm font-semibold text-gray-500 italic truncate before:content-[''] before:w-2 before:h-2 before:rounded-full before:bg-red-400 before:inline-block before:mr-2 flex items-center">
          {data.config?.endMessage || 'End Process'}
        </div>
      </NodeWrapper>
    </>
  );
};

export const nodeTypes = {
  start: StartNode,
  task: TaskNode,
  approval: ApprovalNode,
  automated: AutomatedNode,
  end: EndNode,
};
