import { create } from 'zustand';
import {
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
} from 'reactflow';

export type NodeData = {
  label: string;
  type: string;
  config?: any;
};

type HistoryState = {
  past: { nodes: Node<NodeData>[]; edges: Edge[] }[];
  future: { nodes: Node<NodeData>[]; edges: Edge[] }[];
};

type RFState = {
  nodes: Node<NodeData>[];
  edges: Edge[];
  selectedNode: Node<NodeData> | null;
  history: HistoryState;

  // History Functions
  captureState: () => void;
  undo: () => void;
  redo: () => void;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (node: Node<NodeData>) => void;
  deleteNode: (nodeId: string) => void;
  updateNodeData: (nodeId: string, data: any) => void;
  setSelectedNode: (node: Node<NodeData> | null) => void;
  setNodes: (nodes: Node<NodeData>[]) => void;
  setEdges: (edges: Edge[]) => void;
  clearCanvas: () => void;
};

const useStore = create<RFState>((set, get) => ({
  nodes: [],
  edges: [],
  selectedNode: null,
  history: { past: [], future: [] },

  captureState: () => {
    const { nodes, edges, history } = get();
    // Cap memory history stack to 30 elements
    const newPast = [...history.past, { 
       nodes: JSON.parse(JSON.stringify(nodes)), 
       edges: JSON.parse(JSON.stringify(edges)) 
    }].slice(-30);
    set({ history: { past: newPast, future: [] } });
  },

  undo: () => {
    const { nodes, edges, history } = get();
    if (history.past.length === 0) return;
    
    const previous = history.past[history.past.length - 1];
    const newPast = history.past.slice(0, -1);
    
    // Save current active state into future before jumping to past
    const newFuture = [{ 
       nodes: JSON.parse(JSON.stringify(nodes)), 
       edges: JSON.parse(JSON.stringify(edges)) 
    }, ...history.future];
    
    set({
      nodes: previous.nodes,
      edges: previous.edges,
      history: { past: newPast, future: newFuture }
    });
  },

  redo: () => {
    const { nodes, edges, history } = get();
    if (history.future.length === 0) return;
    
    const next = history.future[0];
    const newFuture = history.future.slice(1);
    
    const newPast = [...history.past, { 
       nodes: JSON.parse(JSON.stringify(nodes)), 
       edges: JSON.parse(JSON.stringify(edges)) 
    }];
    
    set({
      nodes: next.nodes,
      edges: next.edges,
      history: { past: newPast, future: newFuture }
    });
  },

  onNodesChange: (changes: NodeChange[]) => {
    const needsHistory = changes.some(c => c.type === 'remove' || c.type === 'add');
    if (needsHistory) get().captureState();
    
    set({ nodes: applyNodeChanges(changes, get().nodes) });
  },
  
  onEdgesChange: (changes: EdgeChange[]) => {
    const needsHistory = changes.some(c => c.type === 'remove' || c.type === 'add');
    if (needsHistory) get().captureState();
    
    set({ edges: applyEdgeChanges(changes, get().edges) });
  },
  
  onConnect: (connection: Connection) => {
    get().captureState();
    set({
      edges: addEdge({ ...connection, type: 'smoothstep', animated: true, style: { strokeWidth: 2.5, stroke: '#64748b' } }, get().edges),
    });
  },
  
  addNode: (node: Node<NodeData>) => {
    get().captureState();
    set({
      nodes: [...get().nodes, node],
    });
  },

  deleteNode: (nodeId: string) => {
    get().captureState();
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter((edge) => edge.source !== nodeId && edge.target !== nodeId),
      selectedNode: get().selectedNode?.id === nodeId ? null : get().selectedNode
    });
  },
  
  updateNodeData: (nodeId: string, data: any) => {
    get().captureState();
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return { ...node, data: { ...node.data, ...data } };
        }
        return node;
      }),
      selectedNode: get().selectedNode?.id === nodeId 
        ? { ...get().selectedNode, data: { ...get().selectedNode!.data, ...data } } as Node<NodeData>
        : get().selectedNode
    });
  },
  
  setSelectedNode: (node: Node<NodeData> | null) => {
    set({ selectedNode: node });
  },
  
  setNodes: (nodes: Node<NodeData>[]) => {
    get().captureState();
    set({ nodes });
  },
  
  setEdges: (edges: Edge[]) => {
    set({ edges });
  },

  clearCanvas: () => {
    get().captureState();
    set({ nodes: [], edges: [], selectedNode: null });
  }
}));

export default useStore;
