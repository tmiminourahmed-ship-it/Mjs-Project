import React from "react";
import { useLocation } from "react-router-dom";
import spt from '../../assets/spt.png'; 
import flagT from '../../assets/flagT.png';
import mjsL from '../../assets/mjsL.jpg';
import './homeU.css';

function HomeU() {
  const { state } = useLocation();
  const { userInfo } = state || {};

  return (
    <div>
      <header className="headerU">
        <div className="left">
          <img src={mjsL} alt="Ministère de la jeunesse et du sport" className="header-logo" />
        </div>

        {/* Section utilisateur */}
        {userInfo && (
          <div className="header-user">
            <span>{userInfo.username}&nbsp;مرحبا بك</span> {/* Affiche le nom d'utilisateur */}
          </div>
        )}
        <div className="right">
          <img src={flagT} alt="Drapeau de la Tunisie" className="header-flag" />
        </div>
      </header>

      {/* Conteneur pour le texte et l'image */}
      <div className="main-container1">
        <div className="text-section1">
          <span className="titreU">كراسات الشروط: مرجعيتكم القانونية والإدارية</span>
          <p>
            تقدم هذه البوابة كراسات الشروط المتعلقة بمجالات الشباب والرياضة بشكل واضح ودقيق. نضع بين أيديكم كل المتطلبات اللازمة لإنشاء مؤسسات، تنظيم أنشطة، أو إدارة مرافق رياضية. سواء كنتم مستثمرين أو مؤسسات، ستجدون هنا المعلومات اللازمة لضمان الامتثال الكامل للقوانين والأنظمة. نحرص على توفير محتوى موثوق وحديث ليكون مرجعكم الأول.
          </p>
        </div>

        {/* Section image */}
        <div className="image-section1">
          <img src={spt} alt="Ministère de la jeunesse et du sport" />
        </div>
      </div>

      {/* Section des statistiques */}
      <div className="stats-section">
      <h2 className="titreUu">إحصائيات رئيسية</h2>
      <br /><br />
        <div className="stats-container">
          <div className="stat">
            <i className="fas fa-users"></i>
            <span>150+</span>
            <p>مستخدم نشط</p>
          </div>
          <div className="stat">
            <i className="fas fa-chart-line"></i>
            <span>75%</span>
            <p>نسبة الرضا</p>
          </div>
          <div className="stat">
            <i className="fas fa-project-diagram"></i>
            <span>20</span>
            <p>مشروع تم إطلاقه</p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeU;
