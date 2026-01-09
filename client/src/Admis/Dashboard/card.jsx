import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";
import { FaUsers, FaBuilding, FaChartBar,FaFutbol } from "react-icons/fa";

// Animation d'apparition fluide
const fadeInUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const CardContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 50px;
  justify-content: center;
  margin-top: -500px;
`;

const CardWrapper = styled.div`
  display: flex;
  align-items: center;
  background: rgb(255, 255, 255);
  padding: 15px;
  border-radius: 12px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  gap: 15px;
  justify-content: space-between;
  width: 220px;
  animation: ${fadeInUp} 0.8s ease-out;

  // Animation hover
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.2);
  }
`;

const Icon = styled.div`
  font-size: 1.8rem;
  color: #6D2323;
`;

const CardText = styled.div`
  display: flex;
  flex-direction: column;
`;

const CardTitle = styled.h3`
  font-size: 0.9rem;
  font-weight: bold;
  color: #333;
  margin: 0;
`;

const CardValue = styled.p`
  font-size: 0.8rem;
  color: #666;
  margin: 5px 0 0 0;
  font-weight: 500;
`;

const Card = () => {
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

  return (
    <CardContainer>
      <CardWrapper>
        <Icon><FaUsers /></Icon>
        <CardText>
          <CardTitle>مجموع المستثمرين</CardTitle>
          <CardValue>{loading ? "Chargement..." : error ? error : clientCount}</CardValue>
        </CardText>
      </CardWrapper>

      <CardWrapper>
        <Icon><FaBuilding /></Icon>
        <CardText>
          <CardTitle>عدد القاعات الرياضية</CardTitle>
          <CardValue>150</CardValue>
        </CardText>
      </CardWrapper>

      <CardWrapper>
        <Icon><FaChartBar /></Icon>
        <CardText>
          <CardTitle>عدد المشاريع المنجزة</CardTitle>
          <CardValue>320</CardValue>
        </CardText>
      </CardWrapper>

      <CardWrapper>
        <Icon><FaFutbol /></Icon>
        <CardText>
          <CardTitle>عدد ملاعب الرياضية</CardTitle>
          <CardValue>40</CardValue>
        </CardText>
      </CardWrapper>

    </CardContainer>
  );
};

export default Card;
