
import React from 'react';
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const ProgressChart = ({ habits }) => {
  const data = {
    labels: habits.map(h => h.name),
    datasets: [
      {
        label: 'Progress',
        data: habits.map(h => h.dates.length),
      },
    ],
  };

  return <Bar data={data} />;
};

export default ProgressChart;
