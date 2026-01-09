import React from 'react';
import './Main1.css';
import menu1 from '../../assets/menu1.png';
import { useNavigate } from 'react-router-dom'; // Importer useNavigate

function Main1() {
  const navigate = useNavigate(); // Initialiser useNavigate

  const handleDiscoverMore1 = () => {
    navigate('/loginReg'); // Rediriger vers la page de connexion
  };
  const handleDiscoverMore2 = () => {
    navigate('/LoginRegAdmis'); // Rediriger vers la page de connexion
  };

  return (
    <div className="main-container">
      <div className="text-section">
        <h1 className='titre'>مرحبًا بكم على بوابة كراسات الشروط</h1>
        <p>
          يهدف هذا القسم إلى تقديم كراسات الشروط المتعلقة بمجالات متعددة تشمل: 
          كراس شروط إحداث مؤسسات الشباب الخاصة، 
          كراس شروط تنظيم الأنشطة الترفيهية الموجهة للشباب، 
          كراس شروط إحداث الفضاءات الترفيهية للأطفال والشباب من قبل الخواص، 
          كراس شروط القاعات الخاصة للرياضة، 
          كراس شروط بعث مراكز التربصات وتكوين الرياضيين من قبل الخواص، 
          بالإضافة إلى كراس شروط تعشيب الملاعب الرياضية بالعشب الاصطناعي.
        </p>
        <div className="button-container">
          <button className="btn-discover1" onClick={handleDiscoverMore1}>المستثمر</button>
          <button className="btn-discover2" onClick={handleDiscoverMore2}>الموظف</button>
        </div>
      </div>

      <div className="image-section">
        <img src={menu1} alt="Ministère de la jeunesse et du sport" />
      </div>
    </div>
  );
}

export default Main1;
