import React from 'react';
import './Main2.css';  // Assurez-vous d'ajouter le fichier CSS pour le style
import { FaBuilding, FaUsers, FaFileAlt } from 'react-icons/fa'; // Importation des icônes

function Main2() {
  return (
    <div id="about-us" className="main2-container">
      <h1 className='mn'>من نحن؟</h1>

      <div className="intro">
        <p>
          وزارة الشباب والرياضة في تونس تعمل على تعزيز الرياضة والشباب من خلال برامج متنوعة تدعم التطوير الشخصي والمهني للمواطنين.
          من خلال توفير الدعم المادي والمعنوي، تنظم الوزارة مشاريع تدريبية للشباب، تساهم في إحداث قاعات رياضية، وتنظيم الفعاليات الثقافية والرياضية.
        </p>
      </div>

      <div className="card-container">
        <div className="card">
          <FaBuilding className="icon" />
          <h2 className='h3h'>إحداث مؤسسات الشباب</h2>
          <p>تسعى الوزارة إلى إنشاء مؤسسات دعم للشباب التي تتيح لهم الفرص لتطوير مهاراتهم والإبداع.</p>
        </div>

        <div className="card">
          <FaUsers className="icon" />
          <h2 className='h3h'>الأنشطة الترفيهية</h2>
          <p>تنظم الوزارة الأنشطة الرياضية والثقافية التي تعزز من التفاعل الاجتماعي بين الشباب.</p>
        </div>

        <div className="card">
          <FaFileAlt className="icon" />
          <h2 className='h3h'>كراسات الشروط</h2>
          <p>تقدم الوزارة كراسات الشروط الخاصة بمختلف المشاريع التي تهدف إلى تحسين المنشآت الرياضية ودعم التدريب الرياضي.</p>
        </div>
      </div>
      
      <div className="cta">
        <a href="/more-info" className="btn-more-info">اكتشف المزيد</a>
      </div>
    </div>
  );
}

export default Main2;
