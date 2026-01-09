import React from 'react';
import { FaFilePdf } from 'react-icons/fa';
import './table.css'; 
import pdf1 from './pdf1.pdf';
import pdf2 from './pdf2.pdf';
import pdf3 from './pdf3.pdf';
import pdf4 from './pdf4.pdf';
import pdf5 from './pdf5.pdf';
import pdf6 from './pdf6.pdf';

const TableC = () => {
  const data = [
    { title: 'كراس شروط تنظيم الأنشطة الترفيهية الموجهة للشباب', pdfLink: pdf1 },
    { title: 'كراس شروط إحداث مؤسسات الشباب الخاصة', pdfLink: pdf2 },
    { title: 'كراس شروط إحداث الفضاءات الترفيهية للأطفال و الشباب من قبل الخواص', pdfLink: pdf3 },
    { title: 'كراس شروط القاعات الخاصة للرياضة', pdfLink: pdf4 },
    { title: 'كراس شروط بعث مراكز التربصات و تكوين الرياضيين من قبل الخواص', pdfLink: pdf5 },
    { title: 'كراس شروط تعشيب الملاعب الرياضية بالعشب الإصطناعي', pdfLink: pdf6 },
  ];

  return (
    <div id="table-us" className="table-container">
      <h1 className='mn1'>-كراس الشروط-</h1>
      <table className="custom-table">
        <thead>
          <tr>
            <th>العنوان</th>
            <th>الملف</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.title}</td>
              <td>
                <a href={item.pdfLink} target="_blank" rel="noopener noreferrer" className="pdf-link">
                  <FaFilePdf className="pdf-icon" /> تحميل
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableC;
