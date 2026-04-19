const BACKEND_URL = 'http://localhost:3001/api';

export const getAutomations = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/automations`);
    if (!response.ok) throw new Error('Network response was not ok');
    return await response.json();
  } catch (error) {
    console.error("Backend fetch failed, ensure server.js is running concurrently:", error);
    return [
      { id: "send_email", label: "Send Email (Offline Fallback)", params: ["to", "subject"] }
    ];
  }
};

export const simulateWorkflow = async (workflowData: any) => {
  try {
    const response = await fetch(`${BACKEND_URL}/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(workflowData)
    });
    
    if (!response.ok) {
       const err = await response.json();
       throw new Error(err.error || 'Server error occurred during execution');
    }
    
    return await response.json();
  } catch (error: any) {
    throw new Error(error.message || 'Failed to connect to express backend simulation engine');
  }
};
