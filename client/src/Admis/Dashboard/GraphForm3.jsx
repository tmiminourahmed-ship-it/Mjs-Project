import React, { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import styled from 'styled-components';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const GraphContainer = styled.div`
  width: 60%;
  height: 350px;
  margin: 0 auto;
`;

const Graph = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:9000/api/InvLoisir/count")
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
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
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
        text: '      عدد المستثمرين في الفضاءات الترفيهية لاطفال وشباب من قبل الخواص',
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
