import {
  Line,
} from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  Filler
);

const data = {
  labels: [
    "08:30",
    "08:35",
    "08:40",
    "08:45",
    "08:50",
    "08:55",
    "09:00",
  ],

  datasets: [
    {
      label: "Risk Score",
      data: [20, 28, 35, 48, 60, 74, 86],
      borderColor: "#ef4444",
      backgroundColor: "rgba(239,68,68,0.15)",
      fill: true,
      tension: 0.4,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,

  plugins: {
    legend: {
      display: false,
    },
  },

  scales: {
    x: {
      ticks: {
        color: "#94a3b8",
      },
      grid: {
        color: "#1e293b",
      },
    },

    y: {
      min: 0,
      max: 100,

      ticks: {
        color: "#94a3b8",
      },

      grid: {
        color: "#1e293b",
      },
    },
  },
};

function LiveChart() {
  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 h-[400px]">

      <div className="flex justify-between mb-6">

        <div>

          <h2 className="text-2xl font-bold text-white">
            Live Sensor Analytics
          </h2>

          <p className="text-slate-400">
            Compound Risk Trend
          </p>

        </div>

        <span className="text-green-400 font-semibold animate-pulse">
          ● LIVE
        </span>

      </div>

      <Line
        data={data}
        options={options}
      />

    </div>
  );
}

export default LiveChart;