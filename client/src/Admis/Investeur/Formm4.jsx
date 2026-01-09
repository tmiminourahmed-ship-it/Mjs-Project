import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import GrphForm from '../Dashboard/GraphForm4';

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

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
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
  direction: rtl;

  h2 {
    color: #6d2323;
    margin-bottom: 15px;
    font-size: 1.8rem;
    text-align: right;
  }

  p {
    color: #000000;
    margin-bottom: 10px;
    font-size: 1rem;
    text-align: right;
  }

  .section {
    margin-bottom: 20px;
  }

  .section-title {
    font-weight: bold;
    color: #6d2323;
    margin-bottom: 10px;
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

const InvestorsList = () => {
  const [investors, setInvestors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedInvestor, setSelectedInvestor] = useState(null);

  useEffect(() => {
    const fetchInvestors = async () => {
      try {
        const response = await axios.get('http://localhost:9000/api/invsport');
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
              <InvestorName>
                {investor.Motivation.namePrenom}
              </InvestorName>
              <Description>{investor.Motivation.PersonalAddress}</Description>
              <ViewMoreButton onClick={() => handleViewMore(investor)}>
                عرض المزيد
              </ViewMoreButton>
            </InvestorCard>
          ))}
        </Container>

        {selectedInvestor && (
          <ModalOverlay>
            <ModalContent>
              <h2>تفاصيل المستثمر</h2>

              <div className="section">
                <div className="section-title">معلومات الشخصية:</div>
                <p>الاسم الكامل: {selectedInvestor.Motivation.namePrenom}</p>
                <p>الهوية: {selectedInvestor.Motivation.numeroIdentite}</p>
                <p>الهاتف: {selectedInvestor.Motivation.Telephone}</p>
                <p>البريد الإلكتروني: {selectedInvestor.Motivation.email}</p>
                <p>العنوان الشخصي: {selectedInvestor.Motivation.PersonalAddress}</p>
              </div>

              <div className="section">
                <div className="section-title">معلومات العقار:</div>
                <p>عنوان العقار: {selectedInvestor.PropertyID.PropertyAddress}</p>
                <p>الولاية: {selectedInvestor.PropertyID.State2}</p>
                <p>المساحة الإجمالية: {selectedInvestor.PropertyID.totalPropertyArea} م²</p>
              </div>

              <div className="section">
                <div className="section-title">تفاصيل استخدام العقار:</div>
                {selectedInvestor.PropertyID.propertyUsageFormats.map((format, index) => (
                  <div key={index}>
                    <p>النوع: {format.format}</p>
                    {format.otherDetails && <p>تفاصيل أخرى: {format.otherDetails}</p>}
                    <p>ملف PDF: <a href={`http://localhost:9000/${format.pdfFile}`} target="_blank" rel="noopener noreferrer">عرض الملف</a></p>
                  </div>
                ))}
              </div>

              <div className="section">
                <div className="section-title">تفاصيل إضافية:</div>

                {/* صالة الألعاب الرياضية */}
                <p>صالة الألعاب الرياضية: {selectedInvestor.PropertyID.gymRoom.exists}</p>
                {selectedInvestor.PropertyID.gymRoom.exists === "نعم" && (
                  <>
                    <p>عدد الغرف: {selectedInvestor.PropertyID.gymRoom.numberOfRooms}</p>
                    <p>المساحة: {selectedInvestor.PropertyID.gymRoom.area} م²</p>
                  </>
                )}

                {/* المسبح */}
                <p>المسبح: {selectedInvestor.PropertyID.swimmingPool.exists}</p>
                {selectedInvestor.PropertyID.swimmingPool.exists === "نعم" && (
                  <>
                    <p>عدد الغرف: {selectedInvestor.PropertyID.swimmingPool.numberOfRooms}</p>
                    <p>المساحة: {selectedInvestor.PropertyID.swimmingPool.area} م²</p>
                  </>
                )}

                {/* غرف تبديل الملابس */}
                <p>غرف تبديل الملابس: {selectedInvestor.PropertyID.changingRooms.exists}</p>
                {selectedInvestor.PropertyID.changingRooms.exists === "نعم" && (
                  <>
                    <p>عدد الغرف: {selectedInvestor.PropertyID.changingRooms.numberOfRooms}</p>
                    <p>المساحة: {selectedInvestor.PropertyID.changingRooms.area} م²</p>
                  </>
                )}

                {/* الوحدات الصحية */}
                <p>الوحدات الصحية: {selectedInvestor.PropertyID.sanitaryUnits.exists}</p>
                {selectedInvestor.PropertyID.sanitaryUnits.exists === "نعم" && (
                  <>
                    <p>عدد الغرف: {selectedInvestor.PropertyID.sanitaryUnits.numberOfRooms}</p>
                    <p>المساحة: {selectedInvestor.PropertyID.sanitaryUnits.area} م²</p>
                  </>
                )}

                {/* مساحة التخزين */}
                <p>مساحة التخزين: {selectedInvestor.PropertyID.storageSpace.exists}</p>
                {selectedInvestor.PropertyID.storageSpace.exists === "نعم" && (
                  <p>المساحة: {selectedInvestor.PropertyID.storageSpace.area} م²</p>
                )}

                {/* المساحة الخارجية */}
                <p>المساحة الخارجية: {selectedInvestor.PropertyID.outdoorSpace.exists}</p>
                {selectedInvestor.PropertyID.outdoorSpace.exists === "نعم" && (
                  <p>المساحة: {selectedInvestor.PropertyID.outdoorSpace.area} م²</p>
                )}

                {/* مواقف السيارات */}
                <p>مواقف السيارات: {selectedInvestor.PropertyID.carShelter.exists}</p>
                {selectedInvestor.PropertyID.carShelter.exists === "نعم" && (
                  <p>المساحة: {selectedInvestor.PropertyID.carShelter.area} م²</p>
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