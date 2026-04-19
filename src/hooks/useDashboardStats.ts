import { useState, useEffect } from 'react';

interface StatsData {
  chartData: any[];
  metrics: { activeEngines: number; completedToday: number; exceptions: number };
}

export const useDashboardStats = (pollingIntervalMs = 5000) => {
  const fallbackData: StatsData = {
    chartData: [
      { name: 'Mon', completed: 40, active: 24 },
      { name: 'Tue', completed: 30, active: 13 },
      { name: 'Wed', completed: 20, active: 38 },
      { name: 'Thu', completed: 27, active: 39 },
      { name: 'Fri', completed: 18, active: 48 },
      { name: 'Sat', completed: 0, active: 0 },
      { name: 'Sun', completed: 0, active: 0 },
    ],
    metrics: { activeEngines: 0, completedToday: 0, exceptions: 0 }
  };

  const [data, setData] = useState<StatsData>(fallbackData);
  const [loading, setLoading] = useState(true);
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/stats');
        if (!response.ok) throw new Error('API Sync Failed');
        
        const json = await response.json();
        if (json && json.metrics && json.chartData) {
           setData(json);
           setIsOffline(false);
        } else {
           throw new Error('Invalid JSON Payload schema');
        }
      } catch (err) {
        // Fallback triggered transparently
        setIsOffline(true);
      } finally {
        setLoading(false);
      }
    };
    
    fetchStats();
    
    const interval = setInterval(fetchStats, pollingIntervalMs);
    return () => clearInterval(interval);
  }, [pollingIntervalMs]);

  return { data, loading, isOffline };
};
