import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get(['/automations', '/api/automations'], (req, res) => {
  res.json([
    { id: "send_email", label: "Send Email Configuration", params: ["to", "subject", "cc"] },
    { id: "generate_doc", label: "Generate PDF Document", params: ["template", "recipient"] },
    { id: "update_status", label: "Update Employee Status", params: ["userId", "newStatus"] },
    { id: "trigger_webhook", label: "Trigger External Webhook", params: ["url", "payload", "auth_token"] }
  ]);
});

app.get('/api/stats', (req, res) => {
  const baseData = [
    { name: 'Mon', completed: 40, active: 24 },
    { name: 'Tue', completed: 30, active: 13 },
    { name: 'Wed', completed: 20, active: 38 },
    { name: 'Thu', completed: 27, active: 39 },
    { name: 'Fri', completed: 18, active: 48 },
    { name: 'Sat', completed: 23, active: 38 },
    { name: 'Sun', completed: Math.floor(Math.random() * 30) + 30, active: Math.floor(Math.random() * 20) + 40 },
  ];
  res.json({
    chartData: baseData,
    metrics: {
      activeEngines: 1248 + Math.floor(Math.random() * 10),
      completedToday: 842 + Math.floor(Math.random() * 5),
      exceptions: 23
    }
  });
});

app.post(['/simulate', '/api/simulate'], (req, res) => {
  const { nodes, edges } = req.body;
  
  if (!nodes || !edges || nodes.length === 0) {
    return res.status(400).json({ error: "Invalid payload: Workflow graph topology missing or empty." });
  }

  const startNodes = nodes.filter((n) => n.type === 'start');
  if (startNodes.length === 0) return res.status(400).json({ error: "Validation Error: Graph requires a Start Node." });
  
  const logs = [];
  const executionQueue = [...startNodes];
  const visited = new Set();
  let stepCount = 1;
  const MAX_STEPS = 150;
  
  while (executionQueue.length > 0 && stepCount < MAX_STEPS) {
    const currentNode = executionQueue.shift();
    
    if (visited.has(currentNode.id)) {
       logs.push(`⚠️ Detected Cycle at Node: [${currentNode.type.toUpperCase()}] -> Execution loop halted.`);
       continue;
    }
    visited.add(currentNode.id);
    
    logs.push(`Step ${stepCount}: [${currentNode.type.toUpperCase()}] -> "${currentNode.data.config?.title || currentNode.data.label}"`);
    
    if (currentNode.type === 'automated' && currentNode.data.config?.action) {
       logs.push(`   |-- ⚙️ Backend action dispatched: '${currentNode.data.config.action}'.`);
    }

    if (currentNode.type === 'end') {
       logs.push(`   |-- 🛑 Target achieved: Workflow branch completed successfully.`);
       stepCount++;
       continue;
    }

    const outgoingEdges = edges.filter((e) => e.source === currentNode.id);
    if (outgoingEdges.length === 0) {
       logs.push(`Warning: Graph execution dropped at [${currentNode.type}]. Branch disconnected without an End node.`);
    } else {
       for (const edge of outgoingEdges) {
          const targetNode = nodes.find(n => n.id === edge.target);
          if (targetNode) executionQueue.push(targetNode);
       }
    }
    stepCount++;
  }
  
  if (stepCount >= MAX_STEPS) {
    return res.status(400).json({ error: "Validation Error: Endless cycle or complexity constraint reached." });
  }
  
  res.json({ success: true, logs });
});

// Dynamic Execution Route for real LIVE integration testing
app.post('/api/action/:integrationId', (req, res) => {
  const { integrationId } = req.params;
  const payload = req.body;
  
  console.log(`Live Action Triggered: ${integrationId}`, payload);
  
  setTimeout(() => {
     if (integrationId === 'send_email') {
        return res.json({ status: 'success', serverTrace: `[Node Engine] Successfully dispatched mocked SMTP relay to ${payload.to || 'Unknown Address'}. Subject: "${payload.subject || 'No Subject'}"` });
     }
     if (integrationId === 'generate_doc') {
        return res.json({ status: 'success', serverTrace: `[Node Engine] Successfully rendered dynamic PDF document for template "${payload.template || 'Default'}"` });
     }
     if (integrationId === 'update_status') {
        return res.json({ status: 'success', serverTrace: `[Node Engine] Employee profile ${payload.userId || 'Unknown'} status forcibly mutated to '${payload.newStatus || 'Active'}' in memory.` });
     }
     if (integrationId === 'trigger_webhook') {
        return res.json({ status: 'success', serverTrace: `[Node Engine] Secure cURL proxy dispatched external payload. Target connection handshake confirmed.` });
     }
     
     return res.json({ status: 'success', serverTrace: `[Node Engine] Generic Webhook ${integrationId} processed memory map.` });
  }, 400); // Slight delay for realistic latency testing on frontend
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Express BFS Simulation Backend active on http://localhost:${PORT}`);
});
