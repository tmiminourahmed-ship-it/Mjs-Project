import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
import styled from "styled-components";
import Card from './card';
import Graph from './graph'; // Importation du composant Graph

Chart.register(ArcElement, Tooltip, Legend);

const DashboardContainer = styled.div`
  position: absolute;
  top: 255px;
  left: 30px;
  width: 300px;
  padding: 20px;
  background: #fff;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
  z-index: 10;
`;

const TotalUsers = styled.p`
  font-size: 1.2rem;
  font-weight: bold;
  color: #555;
  margin-top: 15px;
`;

const ErrorMessage = styled.p`
  color: red;
  font-size: 1rem;
  font-weight: bold;
`;

const ChartWrapper = styled.div`
  margin-top: 20px;
`;

const Dashboard = () => {
  const [clientCount, setClientCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:9000/api/auth/clients/count")
      .then((response) => response.json())
      .then((data) => {
        if (data.totalClients !== undefined) {
          setClientCount(data.totalClients);
        } else {
          throw new Error("Unexpected response format");
        }
      })
      .catch((error) => {
        setError("Erreur lors de la récupération du nombre de clients.");
        console.error(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const pieChartData = {
    labels: ["المستثمريين", "أخرين"],
    datasets: [
      {
        data: [clientCount, 1000 - clientCount],
        backgroundColor: ["#4caf50", "#f44336"],
        hoverOffset: 4,
      },
    ],
  };

  return (
    <>
      {/* Les cartes sont maintenant en dehors de DashboardContainer */}
      <Card />  

      <DashboardContainer>
        {loading ? (
          <p>Chargement...</p>
        ) : error ? (
          <ErrorMessage>{error}</ErrorMessage>
        ) : (
          <>
            <TotalUsers> مجموع المستثمرين : {clientCount}</TotalUsers>
            <ChartWrapper>
              <Pie data={pieChartData} />
            </ChartWrapper>
          </>
        )}
      </DashboardContainer>

      {/* Appel du composant Graph pour afficher le graphique */}
      <Graph />
    </>
  );
};

export default Dashboard;
