import React, { useCallback, useRef } from 'react';
import ReactFlow, { Background, Controls, MiniMap, ReactFlowProvider, type Node } from 'reactflow';
import 'reactflow/dist/style.css';
import { v4 as uuidv4 } from 'uuid';
import useStore from '../store';
import { nodeTypes } from './nodes/CustomNodes';

// Custom Node colors for the MiniMap
const nodeColor = (node: Node) => {
  switch (node.type) {
    case 'start': return '#22c55e'; // Green
    case 'task': return '#3b82f6'; // Blue
    case 'approval': return '#a855f7'; // Purple
    case 'automated': return '#eab308'; // Yellow
    case 'end': return '#ef4444'; // Red
    default: return '#cbd5e1';
  }
};

const CanvasFlow = () => {
  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, addNode, setSelectedNode } = useStore();

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('application/reactflow-label');

      if (typeof type === 'undefined' || !type) {
        return;
      }

      if (reactFlowWrapper.current) {
        const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
        
        // Validation Rule: Start Node must be unique
        if (type === 'start') {
          const hasStart = useStore.getState().nodes.some(n => n.type === 'start');
          if (hasStart) {
            alert("Workflow Constraint: Only one Start Node is permitted per workflow.");
            return;
          }
        }

        const position = {
          x: event.clientX - reactFlowBounds.left - 100,
          y: event.clientY - reactFlowBounds.top - 40,
        };

        const newNode: Node = {
          id: uuidv4(),
          type,
          position,
          data: { label, type, config: {} },
        };

        addNode(newNode);
      }
    },
    [addNode]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node);
  }, [setSelectedNode]);

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, [setSelectedNode]);

  return (
    <div className="flex-1 h-full w-full relative" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        onNodeDragStart={() => useStore.getState().captureState()}
        onDragOver={onDragOver}
        onDrop={onDrop}
        nodeTypes={nodeTypes}
        fitView
        className="bg-gray-50/50"
      >
        <Background color="#cbd5e1" gap={20} size={1.5} />
        <Controls className="bg-white shadow-xl border border-gray-100 rounded-lg overflow-hidden" showInteractive={false} />
        <MiniMap 
           nodeColor={nodeColor}
           nodeBorderRadius={8}
           className="border-2 border-gray-100 rounded-lg shadow-xl bg-white/90 backdrop-blur-sm"
        />
      </ReactFlow>
    </div>
  );
};

export const Canvas = () => (
  <ReactFlowProvider>
    <CanvasFlow />
  </ReactFlowProvider>
);
