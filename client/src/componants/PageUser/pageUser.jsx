import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./pageUser.css";
import HomeU from "../Home_User/homeU";
import Form1 from  "../Form1/form1";
import Form2 from  "../Form2/form2";
import Form3 from  "../Form3/form3";
import Form4 from  "../Form4/form4";
import Profile from '../profile/profile'
import Form4_1 from  "../Form4_1/form4_1";    
 
const HeaderU = () => {
  const { state } = useLocation();
  const { userInfo } = state || {};
  const [selectedLink, setSelectedLink] = useState(null);  

  const renderContent = () => {
    switch (selectedLink) {
      case "link1":
        return <Form1/>;
      case "link2":
        return <Form2/> ;
      case "link3":
        return <Form3/> ;

      case"link4":
        return <Form4/>;

      case"link5":
        return <Form4_1/>;
      
      case"linkU":
        return <Profile/>;
      case "linkR":
          window.location.href = '/loginReg';
          return null;
       
       
      default:
        return  <HomeU/>;
    }
  };

  return (
    <div className="page-container">
      {/* Barre de navigation verticale */}
      <div className="vertical-navbar">
        {userInfo && (
          <div className="navbar-user">
            <i className="fas fa-user"></i>
            <span>{userInfo.username}</span> {/* Affiche le nom d'utilisateur */}
          </div>
        )}
        <div>


          <span></span>
        </div>
        <button
          className="navbar-link"
          onClick={() => setSelectedLink("home")}
        >
              استقبال<i className="fas fa-home"></i>
        </button>
        <button className="navbar-link" onClick={() => setSelectedLink("linkU")}>
             الملف الشخصي&nbsp;&nbsp;&nbsp;
         <span>   </span><i className="fas fa-user"></i>
        </button>

        <button className="navbar-link" onClick={() => setSelectedLink("link1")}>
        الأنشطة الترفيهية الموجهة للشباب &nbsp;&nbsp;&nbsp;
         <span>   </span><i className="fas fa-user-friends"></i>
        </button>

        <button className="navbar-link" onClick={() => setSelectedLink("link2")}>
        مؤسسات الشباب الخاصة&nbsp;&nbsp;&nbsp;
          <i className="fas fa-school"></i> 
        </button>
        <button className="navbar-link" onClick={() => setSelectedLink("link3")}>
        الفضاءات الترفيهية للأطفال و الشباب من قبل الخواص&nbsp;&nbsp;&nbsp;
          <i className="fas fa-child"></i>  
        </button>
        <button className="navbar-link" onClick={() => setSelectedLink("link4")}>
        شروط القاعات الرياضية&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <i className="fas fa-dumbbell"></i>  
        </button>
        <button className="navbar-link" onClick={() => setSelectedLink("link5")}>
             تحميل ملفات القاعات الرياضية  &nbsp;&nbsp;&nbsp;
        <i className="fas fa-upload"></i> 
        </button>
         

        <button className="navbar-link" onClick={() => setSelectedLink("linkR")}>
        <i className="bi bi-arrow-left-circle"></i> رجوع
        </button>

      </div>

      {/* Contenu principal */}
       

        {/* Affichage du contenu basé sur le lien sélectionné */}
        <div className="content-container">{renderContent()}</div>
      </div>
     
  );
};

export default HeaderU;
