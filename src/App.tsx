import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Dashboard } from './pages/Dashboard';
import { Designer } from './pages/Designer';
import { Automations } from './pages/Automations';

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen w-screen bg-[#0b1121] overflow-hidden">
        {/* Core Sidebar Navigation */}
        <Navigation />

        {/* Dynamic Route Injection Box */}
        <main className="flex-1 flex overflow-hidden bg-white sm:rounded-tl-3xl shadow-[-10px_0_30px_rgba(0,0,0,0.5)] relative z-10 border-l border-white/10 m-1 mt-0 ml-0 mr-0 sm:m-0 sm:mt-2">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/designer" element={<Designer />} />
            <Route path="/automations" element={<Automations />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
