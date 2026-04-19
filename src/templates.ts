import { type Edge, type Node } from 'reactflow';
import type { NodeData } from './store';

export const templates: Record<string, { nodes: Node<NodeData>[]; edges: Edge[] }> = {
  onboarding: {
    nodes: [
      { id: 'start-1', type: 'start', position: { x: 50, y: 150 }, data: { label: 'Start Node', type: 'start', config: { title: 'Employee Joined System' } } },
      { id: 'task-1', type: 'task', position: { x: 450, y: 50 }, data: { label: 'Task Node', type: 'task', config: { title: 'Collect Tax Documents', assignee: 'HR Compliance', dueDate: '2026-05-01' } } },
      { id: 'task-2', type: 'task', position: { x: 450, y: 250 }, data: { label: 'Task Node', type: 'task', config: { title: 'Setup IT Hardware', assignee: 'IT Support Team' } } },
      { id: 'auto-1', type: 'automated', position: { x: 850, y: 150 }, data: { label: 'Automated Step', type: 'automated', config: { title: 'Automated Welcome Email', action: 'send_email', params: { send_email: { to: '{employee.email}', subject: 'Welcome to Tredence!' } } } } },
      { id: 'end-1', type: 'end', position: { x: 1250, y: 150 }, data: { label: 'End Node', type: 'end', config: { title: 'Phase Complete', endMessage: 'Employee officially onboarded.' } } }
    ],
    edges: [
      { id: 'e1', source: 'start-1', target: 'task-1', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
      { id: 'e2', source: 'start-1', target: 'task-2', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
      { id: 'e3', source: 'task-1', target: 'auto-1', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
      { id: 'e4', source: 'task-2', target: 'auto-1', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
      { id: 'e5', source: 'auto-1', target: 'end-1', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
    ]
  },
  leaveApproval: {
    nodes: [
      { id: 'start-l', type: 'start', position: { x: 50, y: 150 }, data: { label: 'Start Node', type: 'start', config: { title: 'Leave Registration Trigger' } } },
      { id: 'app-1', type: 'approval', position: { x: 450, y: 150 }, data: { label: 'Approval Node', type: 'approval', config: { title: 'Direct Manager Signoff', approverRole: 'Manager', threshold: 2 } } },
      { id: 'auto-l', type: 'automated', position: { x: 850, y: 150 }, data: { label: 'Automated Step', type: 'automated', config: { title: 'Update internal HRIS', action: 'update_status', params: { update_status: { userId: '{req.userId}', newStatus: 'On Active Leave' } } } } },
      { id: 'end-l', type: 'end', position: { x: 1250, y: 150 }, data: { label: 'End Node', type: 'end', config: { title: 'Registration Verified', endMessage: 'Leave calendar safely synced' } } }
    ],
    edges: [
      { id: 'el1', source: 'start-l', target: 'app-1', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
      { id: 'el2', source: 'app-1', target: 'auto-l', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
      { id: 'el3', source: 'auto-l', target: 'end-l', type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } },
    ]
  }
};
