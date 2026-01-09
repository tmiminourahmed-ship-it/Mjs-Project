import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import styled from "styled-components";
import Dash from "../Dashboard/Dashboard";
import Inv from "../Investeur/Invs"
import Formm1 from "../Investeur/Formm1"
import Formm2 from "../Investeur/Formm2"
import Formm3 from "../Investeur/Formm3"
import Formm4 from "../Investeur/Formm4"
import Formm5 from "../Investeur/Formm5"
import  Contact from "../Investeur/contact"
// Conteneur principal avec une disposition en colonne
const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
`;

// Barre de navigation horizontale pour afficher le nom de l'admin
const HorizontalNavbar = styled.div`
  width: 1208px;
  border-radius: 0px 10px 10px 0;
  background: #f1f1f1;
  color: black;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 30px;
  position: fixed;
  top: 0;
  left: 0;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  z-index: 1000;

  .admin-info {
    font-size: 1.2rem;
    font-weight: bold;
  }

  .notifications {
    position: relative;
    cursor: pointer;
    font-size: 1.5rem;

    .badge {
      position: absolute;
      top: -5px;
      right: -10px;
      background-color: #ff0000;
      color: white;
      font-size: 0.8rem;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
`;

// Conteneur pour le layout principal
const LayoutContainer = styled.div`
  display: flex;
  flex-direction: row-reverse;
  height: calc(100vh - 60px); /* Pour ne pas couvrir la navbar horizontale */
  margin-top: 60px; /* Évite que le contenu soit caché sous la navbar */
`;

// Barre de navigation verticale stylisée
const VerticalNavbar = styled.nav`
  width: 220px;
  border-radius: 20px;
  background: #f1f1f1;
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  padding: 50px 20px;
  box-shadow: -4px 0 6px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  overflow-y: auto; /* Permet le défilement */
  max-height: 100vh; /* Empêche le dépassement de l'écran */

  .navbar-title {
    margin-bottom: 10px;
    h2 {
      font-size: 1rem;
      color: rgba(0, 0, 0, 0.7);
      text-align: center;
      margin: 0;
    }
  }

  .admin-vertical-info {
    font-size: 1.5rem;
    font-weight: bold;
    margin-bottom: 50px;
    text-align: right;
    width: 100%;
    color: rgb(0, 0, 0);
  }

  /* Conteneur pour les liens principaux */
  .navbar-links {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }

  /* Conteneur pour le lien fixé en bas */
  .navbar-bottom {
    margin-top: auto;
    width: 100%;
  }

  button {
    width: 100%;
    background: transparent;
    border: none;
    outline: none;
    color: #000;
    font-size: 0.9rem;
    padding: 10px 15px;
    margin: 8px 0;
    text-align: right;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    border-radius: 5px;
    transition: color 0.3s, background 0.3s;

    &:hover {
      background-color: #e5d0ac;
      color: white;
    }

    i {
      margin-left: 10px;
      font-size: 1rem;
      color: #6d2323;
      transition: color 0.3s;
    }

    &:hover i {
      color: white;
    }
  }
`;

// Contenu principal
const ContentContainer = styled.div`
  flex: 1;
  margin-right: 250px;
  background: #f9f9f9;
  padding: 40px;
  direction: rtl;
  overflow-y: auto;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const AdminDash = () => {
  const { state } = useLocation();
  const { userInfo } = state || {};
  const [selectedLink, setSelectedLink] = useState("home");
  const [notifications, setNotifications] = useState(3); // Example of notifications

  const renderContent = () => {
    switch (selectedLink) {
      case "home":
        return <Dash />;
      case "link1":
        return < Inv />;
      case "link2":
        return  <Formm1 />;
      case "link3":
        return <Formm2 />;
      case "link4":
          return <Formm3 />;
      case "link5":
        return <Formm4 />;
      case "link6":
        return <Formm5 />;
      case "link7":
        return <Contact />;
      case "linkR":
        window.location.href = "/";
        return null;
      default:
        return <div>{"<HomeU/>"}</div>;
    }
  };

  return (
    <PageContainer>
      <HorizontalNavbar>
        <div className="admin-info">
          {userInfo ? `👨‍💼 Admin: ${userInfo.name}` : "Admin"}
        </div>
        <div className="notifications" onClick={() => alert('Show notifications')}>
          <i className="fas fa-bell"></i>
          {notifications > 0 && ( 
            <div className="badge">{notifications}</div>
          )}
        </div>
      </HorizontalNavbar>

      <LayoutContainer>
        <ContentContainer>{renderContent()}</ContentContainer>

        <VerticalNavbar>
          {userInfo && (
            <div className="admin-vertical-info">
              <i className="fas fa-user" style={{ marginLeft: '5px', marginRight: '10px' }}></i>
              {userInfo.name}
            </div>
          )}

          <div className="navbar-title">
            <h2>القائمة الرئيسة</h2>
          </div>
          <div className="navbar-links">
            <button onClick={() => setSelectedLink("home")}>
              لوحة القيادة <i className="fas fa-home"></i>
            </button>
            <button onClick={() => setSelectedLink("link1")}>
              المستثمرين <i className="fas fa-user-friends"></i>
            </button>
            <button onClick={() => setSelectedLink("link2")}>
            الأنشطة الترفيهية الموجهة للشباب <i className="fas fa-school"></i>
            </button>
            <button onClick={() => setSelectedLink("link3")}>
            مؤسسات الشباب الخاصة<i className="fas fa-child"></i>
            </button>
            <button onClick={() => setSelectedLink("link4")}>
            الفضاءات الترفيهية للأطفال و الشباب من قبل الخواص<i className="fas fa-theater-masks"></i>
            </button>
            <button onClick={() => setSelectedLink("link5")}>
            شروط القاعات الخاصة للرياضة  <i className="fas fa-dumbbell"></i>
            </button>

            <button onClick={() => setSelectedLink("link6")}>
                   بداية النشاط  <i className="fas fa-file-import"></i>
            </button>
            <button onClick={() => setSelectedLink("link7")}>
                   اقتراحات <i className="fas fa-file-import"></i>
            </button>
          </div>
          <div className="navbar-bottom">
            <button onClick={() => setSelectedLink("linkR")}>
              <i className="fas fa-arrow-circle-left"></i> رجوع
            </button>
            
          </div>
        </VerticalNavbar>
      </LayoutContainer>
    </PageContainer>
  );
};

export default AdminDash;
