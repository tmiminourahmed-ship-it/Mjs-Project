import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import GrphForm from '../Dashboard/GraphForm4';

// Styles
const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 20px;
  justify-content: start;
  position: relative;
  right: 40px;
  top: 10px;
  max-height: 80vh;
  overflow-y: auto;
`;

const InvestorCard = styled.div`
  background: #f4f4f4;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
  }
`;

const InvestorName = styled.h3`
  margin-bottom: 10px;
  font-size: 1.5rem;
  color: #333;
`;

const ViewMoreButton = styled.button`
  background-color: #4caf50;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background-color: #45a049;
  }
`;

const Description = styled.p`
  height: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

// Composant InvestorsList
const InvestorsList = () => {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const response = await axios.get('http://localhost:9000/api/debutSports');
        setInvestors(response.data);
        setLoading(false);
      } catch (err) {
        setError('Erreur lors du chargement des investisseurs');
        setLoading(false);
      }
    };

    fetchInvestors();
  }, []);

  const handleViewMore = (investor) => {
    setSelectedInvestor(investor);
  };

  const handleCloseModal = () => {
    setSelectedInvestor(null);
  };

  if (loading) return <p>جاري تحميل المستثمرين...</p>;
  if (error) return <p>{error}</p>;

  return (
    <>
      <GrphForm />
      <div>
        <Container>
          {investors.map((investor) => (
            <InvestorCard key={investor._id}>
              <h4>تاريخ التسجيل: {new Date(investor.dateInscription).toLocaleDateString()}</h4>
              <div>
                <h5>الملفات PDF:</h5>
                {investor.fichiersPDF && investor.fichiersPDF.length > 0 ? (
                  <ul>
                    {investor.fichiersPDF.map((pdf, index) => (
                      <li key={index}>
                        <a href={pdf} target="_blank" rel="noopener noreferrer">PDF {index + 1}</a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>لا يوجد ملفات PDF</p>
                )}
              </div>
              <ViewMoreButton onClick={() => handleViewMore(investor)}>عرض المزيد</ViewMoreButton>
            </InvestorCard>
          ))}
        </Container>

        {selectedInvestor && (
          <ModalOverlay>
            <ModalContent>
              <h2>تفاصيل المستثمر</h2>
              <div className="section">
                <p className="section-title">تاريخ التسجيل:</p>
                <p>{new Date(selectedInvestor.dateInscription).toLocaleDateString()}</p>
              </div>

              <div className="section">
                <p className="section-title">الملفات PDF:</p>
                {selectedInvestor.fichiersPDF && selectedInvestor.fichiersPDF.length > 0 ? (
                  <ul>
                    {selectedInvestor.fichiersPDF.map((pdf, index) => (
                      <li key={index}>
                        <a href={pdf} target="_blank" rel="noopener noreferrer">PDF {index + 1}</a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>لا يوجد ملفات PDF</p>
                )}
              </div>

              <CloseButton onClick={handleCloseModal}>إغلاق</CloseButton>
            </ModalContent>
          </ModalOverlay>
        )}
      </div>
    </>
  );
};

export default InvestorsList;
