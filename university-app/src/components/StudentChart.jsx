import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// Бағаны санға ауыстыру
const gradeToNumber = (grade) => {
  if (!grade) return 0; // grade жоқ болса, 0 қоямыз
  switch (grade.toUpperCase()) {
    case "A": return 5;
    case "B": return 4;
    case "C": return 3;
    case "D": return 2;
    case "F": return 1;
    default: return 0;
  }
};

// Сандық мәнді қайтадан әріпке ауыстыру (tooltip үшін)
const numberToGrade = (num) => {
  switch (num) {
    case 5: return "A";
    case 4: return "B";
    case 3: return "C";
    case 2: return "D";
    case 1: return "F";
    default: return "-";
  }
};

function StudentChart({ students }) {
  const data = {
    labels: students.map((s) => s.name),
    datasets: [
      {
        label: "Бағасы (A-F)",
        data: students.map((s) => gradeToNumber(s.score)),
        backgroundColor: "rgba(75, 192, 192, 0.5)"
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Студенттердің бағасы (A-F)" },
      tooltip: {
        callbacks: {
          label: function(context) {
            const grade = numberToGrade(context.raw);
            return `Бағасы: ${grade}`;
          }
        }
      }
    },
    scales: {
      y: {
        ticks: {
          stepSize: 1,
          callback: function(value) {
            return numberToGrade(value);
          }
        },
        min: 0,
        max: 5
      }
    }
  };

  return <Bar data={data} options={options} />;
}

export default StudentChart;
