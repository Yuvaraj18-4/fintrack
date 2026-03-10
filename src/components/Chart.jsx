import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Filler,
  Legend
);

function Chart({ income, expense }) {
  const data = {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"], // Mock weekly breakdown for better visuals
    datasets: [
      {
        fill: true,
        label: "Cash Flow",
        // Spreading the total income/expense across weeks for a wave look
        data: [income * 0.2, income * 0.5, income * 0.3, income * 0.8],
        borderColor: "#5271ff",
        backgroundColor: "rgba(82, 113, 255, 0.15)",
        tension: 0.4,
        pointRadius: 0,
        borderWidth: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: 'rgba(15, 18, 24, 0.9)',
        padding: 12,
        cornerRadius: 12,
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "rgba(255,255,255,0.3)", font: { size: 10 } }
      },
      y: {
        grid: { color: "rgba(255,255,255,0.05)" },
        ticks: { color: "rgba(255,255,255,0.3)", font: { size: 10 } }
      }
    }
  };

  return (
    <div style={{ height: "300px" }}>
      <Line data={data} options={options} />
    </div>
  );
}

export default Chart;
