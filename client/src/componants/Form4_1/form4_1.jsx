import React, { useState } from 'react';
import axios from 'axios';
import './forme4_1.css';
import up from '../../assets/upl.png'; // Image de l'icône de téléchargement
import generatePDF from './generatePDF5'; // Importer la fonction generatePDF
import { useLocation } from 'react-router-dom'; // Importer useLocation

const FileUploadForm = () => {
  const [files, setFiles] = useState(Array(9).fill(null)); // Tableau pour stocker les fichiers
  const [dateInscription, setDateInscription] = useState('');
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const location = useLocation(); // Utiliser useLocation pour accéder à state
  const { userInfo = { idUser: 'غير محدد', username: 'غير محدد' } } = location.state || {}; // Extraire userInfo de l'état avec des valeurs par défaut

  // Titres pour chaque fichier PDF
  const titles = [
    "نسخة من الشهادة ملكية او عقد بيع او عقد كراء او عقد هبة او اي وثيقة رسمية",
    "مثال هندسي معد من قبل مهندس معماري مرسم بهيئة المهندسين المعماريين بالبلاد التونسية",
    "شهادة تصريح بالاستثمار مسلمة من وكالة النهوض بالصناعة و التجديد",
    "بطاقة تعريف جبائية",
    "مضمون السجل الوطني الموسسات",
    "شهادة وقائية مسلمة من قبل المصالح الجهوية للحماية المدنية",
    "عقد تأمين",
    "عقود الشغل مع الأعوان القارين وعقود اسداء الخدمات مع أطارات التدريب غير القارين",
    "اتفاقية ممضاة مع الطبيب مرسم بعمادة الاطباء"
  ];

  // Gérer le changement de fichiers pour chaque champ
  const handleFileChange = (index) => (e) => {
    const newFiles = [...files];
    newFiles[index] = e.target.files[0] || null; // Mettre à jour le fichier ou null si aucun fichier n'est sélectionné
    setFiles(newFiles);
  };

  // Gérer le changement de date
  const handleDateChange = (e) => {
    setDateInscription(e.target.value);
  };

  // Soumettre le formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    files.forEach((file, index) => {
      if (file) {
        formData.append('pdfFiles', file); // Ajouter uniquement les fichiers sélectionnés
        formData.append(`titles[${index}]`, titles[index]); // Ajouter le titre correspondant
      }
    });
    formData.append('dateInscription', dateInscription);

    try { 
      const res = await axios.post('http://localhost:9000/api/debutSports/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      console.log("لقد تم حفظ البيانات");
      setResponse(res.data);

      // Préparer les données pour le PDF
      const data = {
        files: files,
        titles: titles,
        dateInscription: dateInscription,
      };

      try {
        await generatePDF(data, userInfo); // Appeler generatePDF avec les données
      } catch (pdfError) {
        console.error('Erreur lors de la génération du PDF :', pdfError);
      }

      setError(null);
      alert('لقد تم حفظ البيانات'); // Afficher une alerte en arabe en cas de succès
    } catch (err) {
      setError(err.response?.data?.errorMessage || 'Une erreur est survenue');
      setResponse(null);
    }
  };

  return (
    <div className="professional-form">
      <h3 className="inve">
        <i className="fas fa-upload"></i> تحميل ملفات PDF
      </h3>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>تاريخ التسجيل :</label>
            <input
              type="datetime-local"
              value={dateInscription}
              onChange={handleDateChange}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* Conteneur pour les informations utilisateur */}
        <div className="user-info-container">
          <div className="user-info-item">
            <span className="field-label">معرف المستخدم:</span>
            <span className="field-value">{userInfo.idUser}</span>
          </div>
          <div className="user-info-item">
            <span className="field-label">اسم المستخدم:</span>
            <span className="field-value">{userInfo.username}</span>
          </div>
        </div>

        {/* 9 champs de téléchargement de fichiers organisés en grille */}
        <div className="pdf-grid-container">
          {Array.from({ length: 9 }).map((_, index) => (
            <div key={index} className="pdf-grid-item">
              <div className="form-group">
                <h5 className="file-upload-title1">{titles[index]}</h5>
                <div className="file-upload-container">
                  <label htmlFor={`file-upload-${index}`} className="file-upload-button">
                    <img src={up} alt="Upload" className="upload-icon" />
                  </label>
                  <input
                    id={`file-upload-${index}`}
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileChange(index)}
                    className="file-input"
                  />
                  {files[index] && (
                    <span className="file-name">{files[index].name}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="submit-button-container">
          <button type="submit" className="submit-button">
            إرسال
          </button>
        </div>
        .
      </form>
    </div>
  );
};

export default FileUploadForm;