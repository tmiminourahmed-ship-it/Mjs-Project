

// Style du titre
 
import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import styled from 'styled-components';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraphContainer = styled.div`
  width: 40%;
  position: absolute;
  right: 400px;
  top: 260px;
  padding: 20px;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
`;

const Graph = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:9000/api/investors/count")
      .then(response => response.json())
      .then(responseData => {
        console.log(responseData);
        setData(responseData);
        setLoading(false);
      })
      .catch(error => {
        console.error("Erreur lors du chargement des données :", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>جاري تحميل البيانات...</p>;
  }

  if (!data.length) {
    return <p>لا توجد بيانات متاحة لعرض الرسم البياني.</p>;
  }

  const chartData = {
    labels: data.map(entry => entry._id),
    datasets: [
      {
        label: 'عدد المستثمرين',
        data: data.map(entry => entry.total),
        backgroundColor: '#A94A4A',
        borderColor: ' #E5D0AC',
        borderWidth: 1,
        barThickness: 40,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'عدد المستثمرين في الأنشطة الترفيهية الموجهة للشباب حسب السنة',
        font: { size: 18 },
        color: '#333',
      },
      legend: { display: false },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'السنة',
          font: { size: 14, weight: 'bold' },
          color: '#333',
        },
      },
      y: {
        title: {
          display: true,
          text: 'عدد المستثمرين',
          font: { size: 14, weight: 'bold' },
          color: '#333',
        },
        ticks: { beginAtZero: true },
      },
    },
  };

  return (
    <GraphContainer>
      <Bar data={chartData} options={chartOptions} />
    </GraphContainer>
  );
};

export default Graph;
