import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import GrphForm from '../Dashboard/GraphForm1'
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

const InvestorsList = () => {
    const [investors, setInvestors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedInvestor, setSelectedInvestor] = useState(null);
  
    useEffect(() => {
      const fetchInvestors = async () => {
        try {
          const response = await axios.get('http://localhost:9000/api/investors/');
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
              <InvestorName>{investor.name} {investor.lastName}</InvestorName>
              <Description>{investor.description}</Description>
              <ViewMoreButton onClick={() => handleViewMore(investor)}>عرض المزيد</ViewMoreButton>
            </InvestorCard>
          ))}
        </Container>
  
        {selectedInvestor && (
  <ModalOverlay>
    <ModalContent>
      <h2>تفاصيل المستثمر</h2>
      <p><strong>الاسم:</strong> {selectedInvestor.name} {selectedInvestor.lastName}</p>
      <p className="date">
        <strong>تاريخ الميلاد:</strong> {new Date(selectedInvestor.birthDate).toLocaleDateString()}
      </p>
      <p><strong>مكان الميلاد:</strong> {selectedInvestor.local}</p>
      <p><strong>رقم الهوية (CIN):</strong> {selectedInvestor.idCin}</p>
      <p><strong>مكان إصدار CIN:</strong> {selectedInvestor.localCin}</p>
      <p className="date">
        <strong>تاريخ إصدار CIN:</strong> {new Date(selectedInvestor.dateCin).toLocaleDateString()}
      </p>
      <p><strong>العنوان الشخصي:</strong> {selectedInvestor.personalAddress}</p>
      <p><strong>المستوى التعليمي:</strong> {selectedInvestor.educLevel}</p>
      <p><strong>أحدث شهادة:</strong> {selectedInvestor.lastCertificate || 'غير متوفر'}</p>
      <p><strong>سنوات الخبرة في النشاط:</strong> {selectedInvestor.activitySeniority || 'غير متوفر'} سنة</p>

      {selectedInvestor.PrivateInstitution && (
        <div>
          <h2>مؤسسة خاصة</h2>
          <p><strong>نوع المؤسسة:</strong> {selectedInvestor.PrivateInstitution.institutionType}</p>
          <p><strong>الخدمات المقدمة:</strong> {selectedInvestor.PrivateInstitution.servicesProvided}</p>
          <p><strong>اسم المشروع:</strong> {selectedInvestor.PrivateInstitution.comNameProject}</p>
          <p><strong>طبيعة المشروع:</strong> {selectedInvestor.PrivateInstitution.natureProject1}</p>
          <p><strong>عدد الوظائف:</strong> {selectedInvestor.PrivateInstitution.numberOfJobs1}</p>
          <p><strong>المدير:</strong> {selectedInvestor.PrivateInstitution.director.nameD} {selectedInvestor.PrivateInstitution.director.lastNameD}</p>
        </div>
      )}

      {selectedInvestor.OrganizingTripsOutsideTheRepublic && (
        <div>
          <h2>تنظيم رحلات خارج الجمهورية</h2>
          <p><strong>أنشطة الاستثمار:</strong> {selectedInvestor.OrganizingTripsOutsideTheRepublic.InvestActivity1.join(', ')}</p>
          <p><strong>اسم المشروع:</strong> {selectedInvestor.OrganizingTripsOutsideTheRepublic.NameProjectComm1}</p>
          <p><strong>عنوان المقر الرئيسي:</strong> {selectedInvestor.OrganizingTripsOutsideTheRepublic.AddressHeadquarters1}</p>
          <p><strong>الحالة:</strong> {selectedInvestor.OrganizingTripsOutsideTheRepublic.State1}</p>
          <p><strong>الرمز البريدي:</strong> {selectedInvestor.OrganizingTripsOutsideTheRepublic.PostalCode1}</p>
        </div>
      )}

      {selectedInvestor.recreationalActivities && (
        <div>
          <h2>أنشطة ترفيهية</h2>
          <p><strong>نوع نشاط الاستثمار:</strong> {selectedInvestor.recreationalActivities.InvestActivity2.join(', ')}</p>
          <p><strong>طبيعة المشروع:</strong> {selectedInvestor.recreationalActivities.natureProject2.join(', ')}</p>
          <p><strong>اسم المشروع:</strong> {selectedInvestor.recreationalActivities.NameProjectComm2}</p>
          <p><strong>عنوان المقر الرئيسي:</strong> {selectedInvestor.recreationalActivities.AddressHeadquarters2}</p>
          <p><strong>الحالة:</strong> {selectedInvestor.recreationalActivities.State2}</p>
          <p><strong>الرمز البريدي:</strong> {selectedInvestor.recreationalActivities.PostalCode2}</p>
        </div>
      )}

      {selectedInvestor.InvestmentFinancing && (
        <div>
          <h2>الاستثمار والتمويل</h2>
          <div>
            <h2>الاستثمار</h2>
            <p><strong>الأرض:</strong> {selectedInvestor.InvestmentFinancing.investment.land}</p>
            <p><strong>البناء:</strong> {selectedInvestor.InvestmentFinancing.investment.buildings}</p>
            <p><strong>التهيئة:</strong> {selectedInvestor.InvestmentFinancing.investment.Initialization}</p>
            <p><strong>التجهيز:</strong> {selectedInvestor.InvestmentFinancing.investment.equipment}</p>
            <p><strong>المعدات:</strong> {selectedInvestor.InvestmentFinancing.investment.equi}</p>
            <p><strong>مصاريف مختلفة:</strong> {selectedInvestor.InvestmentFinancing.investment.otherExpenses}</p>
            <p><strong>إجمالي الاستثمار:</strong> {selectedInvestor.InvestmentFinancing.investment.total}</p>
          </div>
          <div>
            <h2>التمويل</h2>
            <p><strong>أموال ذاتية:</strong> {selectedInvestor.InvestmentFinancing.financing.selfFunds}</p>
            <p><strong>قروض طويلة المدى:</strong> {selectedInvestor.InvestmentFinancing.financing.longTermLoans}</p>
            <p><strong>قروض متوسطة المدى:</strong> {selectedInvestor.InvestmentFinancing.financing.mediumTermLoans}</p>
            <p><strong>قروض قصيرة المدى:</strong> {selectedInvestor.InvestmentFinancing.financing.shortTermLoans}</p>
            <p><strong>منح:</strong> {selectedInvestor.InvestmentFinancing.financing.grants}</p>
            <p><strong>موارد أخرى:</strong> {selectedInvestor.InvestmentFinancing.financing.otherResources}</p>
            <p><strong>إجمالي التمويل:</strong> {selectedInvestor.InvestmentFinancing.financing.total}</p>
          </div>
        </div>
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