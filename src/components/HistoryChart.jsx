import { useState, useEffect } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function HistoryChart() {
  const [range, setRange] = useState("1M");
  
  // Nayi State 4 boxes ke data ke liye
  const [stats, setStats] = useState({ open: 0, last: 0, change: 0, changePercent: 0, isPositive: true });

  const [chartData, setChartData] = useState({
    labels: [],
    datasets: []
  });

  useEffect(() => {
    async function fetchHistory() {
      try {
        const today = new Date();
        const pastDate = new Date(today);
        
        if (range === "1W") pastDate.setDate(today.getDate() - 7);
        else if (range === "1M") pastDate.setMonth(today.getMonth() - 1);
        else if (range === "3M") pastDate.setMonth(today.getMonth() - 3);
        else if (range === "1Y") pastDate.setFullYear(today.getFullYear() - 1);
        else if (range === "5Y") pastDate.setFullYear(today.getFullYear() - 5);
        
        const end = today.toISOString().split('T')[0];
        const start = pastDate.toISOString().split('T')[0];

        const response = await fetch(`https://api.frankfurter.dev/v1/${start}..${end}?base=USD&symbols=EUR`);
        const data = await response.json();

        const dates = Object.keys(data.rates);
        const rates = dates.map(date => data.rates[date].EUR);

        // --- NAYA LOGIC: Stats calculate karna ---
        if (rates.length > 0) {
          const openRate = rates[0]; // Pehle din ka rate
          const lastRate = rates[rates.length - 1]; // Aakhiri din ka rate
          const changeVal = lastRate - openRate;
          const percentVal = (changeVal / openRate) * 100;
          
          setStats({
            open: openRate.toFixed(4),
            last: lastRate.toFixed(4),
            change: changeVal > 0 ? `+${changeVal.toFixed(4)}` : changeVal.toFixed(4),
            changePercent: changeVal > 0 ? `▲ +${percentVal.toFixed(2)}%` : `▼ ${percentVal.toFixed(2)}%`,
            isPositive: changeVal >= 0
          });
        }
        // ------------------------------------------

        setChartData({
          labels: dates,
          datasets: [
            {
              label: `USD to EUR (${range})`,
              data: rates,
              borderColor: '#cef739',
              backgroundColor: 'rgba(206, 247, 57, 0.1)',
              tension: 0.4,
              fill: true
            },
          ],
        });
      } catch (error) {
        console.error("History fetch error", error);
      }
    }
    fetchHistory();
  }, [range]);

  const options = {
    responsive: true,
    plugins: { legend: { position: 'top' } },
    scales: {
      y: { grid: { color: '#333' }, ticks: { color: '#888' } },
      x: { grid: { color: '#333' }, ticks: { color: '#888' } },
    }
  };

  return (
    <>
      {/* Top Header Row for Stats & Range Buttons */}
      <div className="flex justify-between items-end mb-6">
        
        {/* Left Side: 4 Data Boxes */}
        <div className="flex gap-3">
          <div className="bg-[#1a1b23] px-4 py-3 rounded-xl border border-gray-800 min-w-[100px]">
            <p className="text-[10px] text-gray-400 font-semibold tracking-widest mb-1">OPEN</p>
            <p className="text-xl font-medium text-white">{stats.open}</p>
          </div>
          
          <div className="bg-[#1a1b23] px-4 py-3 rounded-xl border border-gray-800 min-w-[100px]">
            <p className="text-[10px] text-gray-400 font-semibold tracking-widest mb-1">LAST</p>
            <p className="text-xl font-medium text-white">{stats.last}</p>
          </div>
          
          <div className="bg-[#1a1b23] px-4 py-3 rounded-xl border border-gray-800 min-w-[100px]">
            <p className="text-[10px] text-gray-400 font-semibold tracking-widest mb-1">CHANGE</p>
            <p className={`text-xl font-medium ${stats.isPositive ? 'text-green-500' : 'text-red-500'}`}>{stats.change}</p>
          </div>
          
          <div className="bg-[#1a1b23] px-4 py-3 rounded-xl border border-gray-800 min-w-[100px]">
            <p className="text-[10px] text-gray-400 font-semibold tracking-widest mb-1">% CHANGE</p>
            <p className={`text-xl font-medium ${stats.isPositive ? 'text-green-500' : 'text-red-500'}`}>{stats.changePercent}</p>
          </div>
        </div>

        {/* Right Side: Time Range Buttons */}
        <div className="flex gap-1 bg-[#1a1b23] p-1 rounded-lg border border-gray-800 h-fit">
          {["1D", "1W", "1M", "3M", "1Y", "5Y"].map((r) => (
            <button 
              key={r}
              onClick={() => setRange(r)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                range === r 
                  ? "bg-gray-700 text-white" 
                  : "text-gray-500 hover:text-white"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

      </div>

      {/* Chart Box */}
      <div className="bg-[#1a1b23] p-6 rounded-2xl border border-gray-800 relative">
        <Line data={chartData} options={options} />
      </div>
    </>
  );
}
