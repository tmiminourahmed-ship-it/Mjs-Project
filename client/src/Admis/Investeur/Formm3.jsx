import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import GrphForm3 from '../Dashboard/GraphForm3';

const Container = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr); /* Deux colonnes de largeur égale */
  gap: 20px;
  padding: 20px;
  justify-content: start; /* Aligner les cartes à gauche */
  position: relative;
  right:  40px;
  top: 10px;
  max-height: 80vh; /* Fixe une hauteur maximale pour le conteneur */
  overflow-y: auto; /* Permet de faire défiler si le contenu dépasse */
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
  background-color: #4CAF50;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  &:hover {
    background-color: #45a049;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5); /* Fond transparent */
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const ModalContent = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 10px;
  max-width: 800px;
  width: 100%;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  max-height: 80vh;
  overflow-y: auto;
  direction: rtl; /* Forcer la direction du texte à droite pour l'arabe */

  h2 {
    color: #6d2323; /* Couleur des titres */
    margin-bottom: 15px;
    font-size: 1.8rem;
    text-align: right; /* Alignement à droite */
  }

  p {
    color: #000000; /* Couleur des paragraphes */
    margin-bottom: 10px;
    font-size: 1rem;
    text-align: right; /* Alignement à droite */
  }

  .date {
    text-align: right; /* Alignement des dates à droite */
  }
`;

const CloseButton = styled.button`
  background-color: #f44336;
  color: white;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  margin-top: 20px;
  &:hover {
    background-color: #e53935;
  }
`;

const Description = styled.p`
  height: 60px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const FullDescription = styled.p`
  max-height: 400px;
  overflow-y: auto;
`;
const TableContainer = styled.div`
  width: 100%;
  overflow-x: auto;
  margin-top: 20px;
`;

const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  background-color: #fff;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
`;

const StyledTh = styled.th`
  background-color: #6d2323;
  color: white;
  padding: 12px;
  text-align: center;
  border: 1px solid #ddd;
`;

const StyledTd = styled.td`
  padding: 10px;
  text-align: center;
  border: 1px solid #ddd;
`;

const NoData = styled.p`
  text-align: center;
  font-size: 16px;
  color: #666;
`;
const InvestorsList = () => {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const response = await axios.get('http://localhost:9000/api/InvLoisir/');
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
      <GrphForm3 />
      <div>
        <Container>
          {investors.map((investor) => (
            <InvestorCard key={investor._id}>
              <InvestorName>{investor.name} {investor.lastName}</InvestorName>
              <Description>{investor.characOfProject?.components}</Description>
              <ViewMoreButton onClick={() => handleViewMore(investor)}>عرض المزيد</ViewMoreButton>
            </InvestorCard>
          ))}
        </Container>

        {selectedInvestor && (
  <ModalOverlay>
    <ModalContent>
      <h2>تفاصيل المستثمر</h2>
      <p><strong>الاسم:</strong> {selectedInvestor.name || 'غير متوفر'} {selectedInvestor.lastName || ''}</p>
      <p className="date">
        <strong>تاريخ الميلاد:</strong> {selectedInvestor.birthDate ? new Date(selectedInvestor.birthDate).toLocaleDateString() : 'غير متوفر'}
      </p>
      <p><strong>مكان الميلاد:</strong> {selectedInvestor.local || 'غير متوفر'}</p>
      <p><strong>رقم الهوية (CIN):</strong> {selectedInvestor.idCin || 'غير متوفر'}</p>
      <p><strong>مكان إصدار CIN:</strong> {selectedInvestor.localCin || 'غير متوفر'}</p>
      <p className="date">
        <strong>تاريخ إصدار CIN:</strong> {selectedInvestor.dateCin ? new Date(selectedInvestor.dateCin).toLocaleDateString() : 'غير متوفر'}
      </p>
      <p><strong>العنوان الشخصي:</strong> {selectedInvestor.personalAddress || 'غير متوفر'}</p>
      <p><strong>المستوى التعليمي:</strong> {selectedInvestor.educLevel || 'غير متوفر'}</p>
      <p><strong>أحدث شهادة:</strong> {selectedInvestor.lastCertificate || 'غير متوفر'}</p>
      <p><strong>سنوات الخبرة في النشاط:</strong> {selectedInvestor.activitySeniority ? `${selectedInvestor.activitySeniority} سنة` : 'غير متوفر'}</p>

      {/* معلومات المشروع */}
      <h2>معلومات المشروع</h2>
      <p><strong>مكونات المشروع:</strong> {selectedInvestor.characOfProject?.components || 'غير متوفر'}</p>
      <p><strong>طبيعة المشروع:</strong> {selectedInvestor.NatureProject || 'غير متوفر'}</p>
      <p><strong>عدد فرص العمل لحاملي الشهادات:</strong> {selectedInvestor.expectedJobOpportunities?.degreeHolders || 'غير متوفر'}</p>
      <p><strong>عدد فرص العمل للآخرين:</strong> {selectedInvestor.expectedJobOpportunities?.others || 'غير متوفر'}</p>

      {/* معلومات المدير */}
      <h2>معلومات المدير</h2>
      <p><strong>اسم المدير:</strong> {selectedInvestor.institutionDirector?.nameD || 'غير متوفر'}</p>
      <p><strong>لقب المدير:</strong> {selectedInvestor.institutionDirector?.lastNameD || 'غير متوفر'}</p>
      <p><strong>رقم البطاقة الوطنية للمدير:</strong> {selectedInvestor.institutionDirector?.idCinD || 'غير متوفر'}</p>
      <p><strong>مكان إصدار البطاقة الوطنية للمدير:</strong> {selectedInvestor.institutionDirector?.localCinD || 'غير متوفر'}</p>
      <p className="date">
        <strong>تاريخ إصدار البطاقة الوطنية للمدير:</strong> {selectedInvestor.institutionDirector?.dateCinD ? new Date(selectedInvestor.institutionDirector.dateCinD).toLocaleDateString() : 'غير متوفر'}
      </p>
      <p><strong>المستوى التعليمي للمدير:</strong> {selectedInvestor.institutionDirector?.educLevelD || 'غير متوفر'}</p>
      <p><strong>آخر شهادة حصل عليها المدير:</strong> {selectedInvestor.institutionDirector?.lastCertificate || 'غير متوفر'}</p>

      {/* الاستثمار والتمويل */}
      <h2>الاستثمار والتمويل</h2>
      {selectedInvestor.investmentAndFunding?.length > 0 ? (
        <table>
          
          <tbody>
          {selectedInvestor.investmentAndFunding?.length > 0 ? (
  <table>
    
    <tbody>
    <TableContainer>
      {selectedInvestor.investmentAndFunding?.length > 0 ? (
        <StyledTable>
          <thead>
            <tr>
              <StyledTh>نوع الاستثمار</StyledTh>
              <StyledTh>المبلغ</StyledTh>
              <StyledTh>مصدر التمويل</StyledTh>
              <StyledTh>ملاحظات</StyledTh>
            </tr>
          </thead>
          <tbody>
            {selectedInvestor.investmentAndFunding.map((investment, index) => {
              let amount, source, notes;

              switch (investment.type) {
                case 'الأرض':
                  amount = investment.amountE;
                  source = investment.sourceE;
                  notes = investment.notesE;
                  break;
                case 'البناءات':
                  amount = investment.amountB;
                  source = investment.sourceB;
                  notes = investment.notesB;
                  break;
                case 'التهيئة':
                  amount = investment.amountC;
                  source = investment.sourceC;
                  notes = investment.notesC;
                  break;
                case 'التجهيز':
                  amount = investment.amountD;
                  source = investment.sourceD;
                  notes = investment.notesD;
                  break;
                case 'المعدات':
                  amount = investment.amountF;
                  source = investment.sourceF;
                  notes = investment.notesF;
                  break;
                case 'مصاريف مختلفة':
                  amount = investment.amountG;
                  source = investment.sourceG;
                  notes = investment.notesG;
                  break;
                default:
                  amount = 'غير محدد';
                  source = 'غير محدد';
                  notes = 'غير محدد';
              }

              return (
                <tr key={index}>
                  <StyledTd>{investment.type || 'غير متوفر'}</StyledTd>
                  <StyledTd>{amount || 'غير متوفر'}</StyledTd>
                  <StyledTd>{source || 'غير متوفر'}</StyledTd>
                  <StyledTd>{notes || 'غير متوفر'}</StyledTd>
                </tr>
              );
            })}
          </tbody>
        </StyledTable>
      ) : (
        <NoData>لم يتم تسجيل أي بيانات حول الاستثمار والتمويل.</NoData>
      )}
    </TableContainer>
    </tbody>
  </table>
) : (
  <p>لم يتم تسجيل أي بيانات حول الاستثمار والتمويل.</p>
)}

          </tbody>
        </table>
      ) : (
        <p>لم يتم تسجيل أي بيانات حول الاستثمار والتمويل.</p>
      )}

      <CloseButton onClick={handleCloseModal}>إغلاق</CloseButton>
    </ModalContent>
  </ModalOverlay>
)}

      </div>
    </>
  );
};

export default InvestorsList;
