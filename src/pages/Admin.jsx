import React from 'react';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import ProgressRing from '../components/ProgressRing';
import { useEffect, useState } from 'react';

const COMPLETION = [
  { month: 'Apr', completion: 22 },
  { month: 'May', completion: 38 },
  { month: 'Jun', completion: 55 },
  { month: 'Jul', completion: 68 },
  { month: 'Aug', completion: 74 },
  { month: 'Sep', completion: 81 }
];

function Admin() {
  const [chartStyles, setChartStyles] = useState({ line: getComputedStyle(document.documentElement).getPropertyValue('--chart-line').trim() || '#0d6efd', grid: getComputedStyle(document.documentElement).getPropertyValue('--chart-grid').trim() || '#e9ecef' });

  useEffect(() => {
    const update = () => {
      const cs = getComputedStyle(document.documentElement);
      setChartStyles({ line: cs.getPropertyValue('--chart-line').trim(), grid: cs.getPropertyValue('--chart-grid').trim() });
    };
    window.addEventListener('themechange', update);
    return () => window.removeEventListener('themechange', update);
  }, []);

  return (
    <div className="row g-3">
      <div className="col-12 col-xl-8">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h4 className="card-title d-flex align-items-center gap-2"><i className="bi bi-graph-up text-success"></i>Preparedness Completion Over Time</h4>
            <div style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={COMPLETION}>
                  <Line type="monotone" dataKey="completion" stroke={chartStyles.line || '#0d6efd'} strokeWidth={3} />
                  <CartesianGrid stroke={chartStyles.grid || '#e9ecef'} strokeDasharray="5 5" />
                  <XAxis dataKey="month" />
                  <YAxis domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
                  <Tooltip formatter={(v) => `${v}%`} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
      <div className="col-12 col-xl-4">
        <div className="card h-100 shadow-sm">
          <div className="card-body">
            <h4 className="card-title d-flex align-items-center gap-2"><i className="bi bi-speedometer2 text-primary"></i>Snapshot</h4>
            <div className="d-flex justify-content-around py-2">
              <ProgressRing value={81} label="Preparedness" color="#0d6efd" />
              <ProgressRing value={64} label="Module Avg" color="#198754" />
              <ProgressRing value={42} label="Drill Rate" color="#ffc107" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;


