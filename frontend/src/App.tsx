import { useEffect, useState } from 'react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// 1. Define the shape of the data coming from our Python backend
interface TelemetryData {
  engine_rpm: number;
  temperature_c: number;
  altitude_m: number;
  time?: string;
}

function App() {
  // 2. State to hold the single newest reading for our KPI Cards
  const [currentData, setCurrentData] = useState<TelemetryData | null>(null);
  
  // 3. State to hold an array of the last 20 readings for our Charts
  const [dataHistory, setDataHistory] = useState<TelemetryData[]>([]);

  useEffect(() => {
    // 4. Open the WebSocket connection to the FastAPI server
    const ws = new WebSocket('ws://localhost:8000/ws/telemetry');

    ws.onopen = () => {
      console.log('Connected to Skyeris telemetry stream');
    };

    ws.onmessage = (event) => {
      // Parse the JSON data sent by Python
      const parsedData: TelemetryData = JSON.parse(event.data);
      
      // Generate a simple HH:MM:SS timestamp for the chart X-axis
      const now = new Date();
      parsedData.time = now.toLocaleTimeString([], { hour12: false });

      // Update the KPI cards instantly
      setCurrentData(parsedData);

      // Update the chart history (keep only the last 20 data points so it scrolls cleanly)
      setDataHistory(prevHistory => {
        const newHistory = [...prevHistory, parsedData];
        if (newHistory.length > 20) {
          return newHistory.slice(newHistory.length - 20);
        }
        return newHistory;
      });
    };

    ws.onclose = () => {
      console.log('Disconnected from telemetry stream');
    };

    // Cleanup the connection if the component unmounts
    return () => {
      ws.close();
    };
  }, []);

  return (
    <div style={{ padding: '30px', fontFamily: 'system-ui, sans-serif', backgroundColor: '#f4f4f9', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', color: '#1a1a1a', marginBottom: '40px' }}>Skyeris Live Telemetry Dashboard</h1>
      
      {/* --- 3 KPI CARDS --- */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '20px', marginBottom: '40px' }}>
        <div style={cardStyle}>
          <h3 style={{ margin: 0, color: '#666' }}>Engine RPM</h3>
          <p style={valueStyle}>{currentData ? currentData.engine_rpm : '--'}</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ margin: 0, color: '#666' }}>Temperature (°C)</h3>
          <p style={valueStyle}>{currentData ? currentData.temperature_c : '--'}</p>
        </div>
        <div style={cardStyle}>
          <h3 style={{ margin: 0, color: '#666' }}>Altitude (m)</h3>
          <p style={valueStyle}>{currentData ? currentData.altitude_m : '--'}</p>
        </div>
      </div>

      {/* --- 2 DIFFERENT CHART TYPES --- */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        
        {/* Chart 1: Line Chart for Engine RPM */}
        <div style={chartContainerStyle}>
          <h3 style={{ textAlign: 'center', color: '#333' }}>Live Engine RPM</h3>
          <ResponsiveContainer width="100%" height={300}>
            {/* isAnimationActive={false} prevents the chart from lagging during high-speed real-time updates */}
            <LineChart data={dataHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="time" />
              <YAxis domain={['dataMin - 200', 'dataMax + 200']} />
              <Tooltip />
              <Line type="monotone" dataKey="engine_rpm" stroke="#2563eb" strokeWidth={3} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Chart 2: Area Chart for Altitude */}
        <div style={chartContainerStyle}>
          <h3 style={{ textAlign: 'center', color: '#333' }}>Live Altitude Tracking</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={dataHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="time" />
              <YAxis domain={['dataMin - 100', 'dataMax + 100']} />
              <Tooltip />
              <Area type="monotone" dataKey="altitude_m" stroke="#16a34a" fill="#bbf7d0" isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        </div>{/* Chart 3: Line Chart for Temperature */}
        <div style={chartContainerStyle}>
          <h3 style={{ textAlign: 'center', color: '#333' }}>Live Temperature Tracking</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={dataHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eee" />
              <XAxis dataKey="time" />
              <YAxis domain={['dataMin - 5', 'dataMax + 5']} />
              <Tooltip />
              <Line type="monotone" dataKey="temperature_c" stroke="#f59e0b" strokeWidth={3} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
  );
}

// Simple inline styles to satisfy the "clean and readable layout" requirement without needing external CSS libraries
const cardStyle = {
  backgroundColor: 'white',
  padding: '25px',
  borderRadius: '12px',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
  flex: 1,
  textAlign: 'center' as const,
};

const valueStyle = {
  fontSize: '2.5rem',
  fontWeight: 'bold',
  color: '#0f172a',
  margin: '15px 0 0 0'
};

const chartContainerStyle = {
  backgroundColor: 'white',
  padding: '20px',
  borderRadius: '12px',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
};

export default App;