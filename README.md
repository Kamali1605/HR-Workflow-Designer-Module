# Tradena Analytics: HR Workflow Designer

An advanced, production-ready Workflow Configuration Engine tailored for HR applications. This platform provides administrators with a visually stunning, drag-and-drop React Flow canvas to design, configure, and mathematically simulate automated business processes (like Onboarding or Leave Approvals).

##  Features

- **Interactive Visual Editor:** Drag-and-drop interface powered by React Flow with premium custom node rendering.
- **Dynamic Property Configuration:** Extensible form panel that dynamically maps schema dependencies (Emails, Dropdowns, Custom Key-Value maps) depending on node context.
- **Mathematical Auto-Layout Algorithms:** Embedded `dagre` directed graph auto-layout capabilities for automatic sequence cleanup.
- **Full Historical State:** Deeply cloned Zustand memory tree supporting instant `Undo` and `Redo` mutations.
- **Advanced Mock Execution Engine:** Local Express.js backend utilizing Breadth-First-Search (BFS) traversal to detect endless loops, missing root nodes, and dead branches.
- **Live Connected Dashboards:** Asynchronous polling charts monitoring `api/stats` and mimicking websocket data streams.

---

##  Architecture & Tech Stack

This project was carefully segregated into logic layers to demonstrate Senior-level proficiency in React ecosystems.

- **Frontend Core:** React 19, TypeScript, Vite
- **Graph Framework:** React Flow (`reactflow`)
- **State Management:** Zustand (`store.ts`)
- **Styling:** Tailwind CSS (Vanilla PostCSS implementations)
- **Backend / Mock API:** Node.js, Express.js
- **Mathematical Layout:** Dagre
- **Charting:** Recharts

### Folder Structure
```text
/src
 ├── /components         # Pure UI / Flow abstractions 
 │    ├── /nodes         # Complex Custom node SVG logic (Start, End, Task...)
 │    └── Canvas.tsx     # Isolated ReactFlow Dropzone
 ├── /pages              # Primary Application Routes (Dashboard, Designer, Automations)
 ├── /hooks              # Extracted reusable logic (useDashboardStats, useStore)
 ├── mockApi.ts          # Frontend API consumption wrapper (fetch calls)
 ├── layout.ts           # Math algorithm abstracting Dagre positioning 
 ├── templates.ts        # Pre-configured HR node arrays (Onboarding)
 └── App.tsx             # Application Router and core structure
/server.js               # Express BFS Mock Engine
```

---

##  Design Decisions & Assumptions

1. **State Management (Zustand over Context):** 
   *Decision:* Zustand was chosen over React's native Context API.
   *Reasoning:* React Flow triggers hundreds of re-renders per second during node-dragging events. Zustand prevents unnecessary `<Provider>` re-renders, allowing the complex visual layer to scale indefinitely without lag.
2. **Backend Mock Simulation (Express.js):** 
   *Decision:* Bootstrapped a local Express server instead of relying purely on frontend setTimeouts or JSON-server.
   *Reasoning:* Validating branching workflows or cyclical execution loops natively requires graph traversal. Offloading the Breadth-First-Search (BFS) validation queue to an isolated backend exactly mimics enterprise microservices.
3. **Responsive Routing:**
   *Decision:* Adopted `react-router-dom` to split the application into multiple functional panels (Dashboard vs Designer vs Automations) to demonstrate an understanding of multi-context SaaS architecture.

---

##  Installation & Execution

This module has been configured with `concurrently` to boot both the React Frontend and the Mock Node.js Backend simultaneously with a single command. 

1. Install Dependencies
```bash
npm install
```

2. Start the Full-Stack Simulation
```bash
npm run dev
```

- Your browser will open the Frontend at `http://localhost:5173`.
- The Express Mock Engine runs silently on `http://localhost:3001` (Accepting calls to `/api/stats`, `/automations`, and `/simulate`).
