import React, { useState } from 'react';
import axios from 'axios';
import './loginReg.css';
import loginI from '../../assets/loginI.png';
import { useNavigate } from 'react-router-dom';

const AuthForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '', // Pour l'inscription
    idUser: '',   // Pour la connexion
    email: '',    // Pour l'inscription
    password: '',
    dateOfBirth: '', // Pour l'inscription
    state: '',       // Pour l'inscription
  });
  const [message, setMessage] = useState('');
  const [isRegistering, setIsRegistering] = useState(true);

  // Liste des états
  const stateEnum = [
    "أريانة", "باجة", "بن عروس", "بنزرت", "قابس", "قفصة", "جندوبة", 
    "القيروان", "القصرين", "قبلي", "الكاف", "مدنين", "المهدية", 
    "منوبة", "المنستير", "نابل", "صفاقس", "سيدي بوزيد", "سليانة", 
    "سوسة", "تطاوين", "توزر", "تونس", "زغوان"
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isRegistering ? '/auth/register' : '/auth/login';
  
    const dataToSend = isRegistering
      ? {
          username: formData.username,
          idUser: formData.idUser,
          email: formData.email,
          password: formData.password,
          dateOfBirth: formData.dateOfBirth,
          state: formData.state,
        }
      : { idUser: formData.idUser, password: formData.password };
  
    try {
      const response = await axios.post(`http://localhost:9000/api${endpoint}`, dataToSend, {
        headers: { 'Content-Type': 'application/json' },
      });
  
      console.log("Réponse du backend :", response.data); // Debugging
  
      if (isRegistering) {
        setMessage('سجل الدخول الان');
        alert('تم التسجيل بنجاح');  
      } else {
        // Vérifier si la réponse contient bien le token
        if (response.data && response.data.token) {
          const token = response.data.token;
          localStorage.setItem("token", token); // Stocker le token dans le localStorage
          console.log("Token enregistré :", token);
          
          // Passer les informations de l'utilisateur à la page suivante
          navigate('/pageUser', { state: { userInfo: response.data.user } });
        } else {
          console.error("⚠️ Aucun token reçu !");
          setMessage("Échec de l'authentification : aucun token reçu.");
        }
      }
    } catch (error) {
      console.error("Erreur lors de la requête :", error); // Debugging
      if (error.response) {
        setMessage(error.response.data.message || 'حدث خطأ');
      } else {
        setMessage('حدث خطأ');
      }
    }
  };
  

  console.log("Message à afficher :", message); // Log du message

  return (
    <div className="auth-form-container">
      <img src={loginI} alt="Top Left" className="image-corner image-top-left" />
      <img src={loginI} alt="Top Right" className="image-corner image-top-right" />
      <img src={loginI} alt="Bottom Left" className="image-corner image-bottom-left" />
      <img src={loginI} alt="Bottom Right" className="image-corner image-bottom-right" />

      <div className="auth-form">
        <h1 className="ti">{isRegistering ? 'التسجيل' : 'تسجيل الدخول'}</h1>
        <form onSubmit={handleSubmit}>
          {isRegistering && (
            <>
              <input
                type="text"
                name="username"
                placeholder="اسم المستخدم"
                value={formData.username}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="البريد الإلكتروني"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <input
                type="date"
                name="dateOfBirth"
                placeholder="تاريخ الميلاد"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
              <select
                name="state"
                value={formData.state}
                onChange={handleChange}
                required
              >
                <option value="" disabled>اختر الولاية</option>
                {stateEnum.map((state, index) => (
                  <option key={index} value={state}>
                    {state}
                  </option>
                ))}
              </select>
            </>
          )}
          <h6>بطاقة التعريف او جواز السفر او الرقم الجباءي!!!</h6>
          <input
            type="text"
            name="idUser"
            placeholder="   معرف المستخدم"
            value={formData.idUser}
            onChange={handleChange}
            required
          />
          
          <input
            type="password"
            name="password"
            placeholder="كلمة المرور"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit">{isRegistering ? 'سجل' : 'تسجيل الدخول'}</button>
        </form>
        {message && (
          <div className={`message ${message.includes('نجاح') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
        <button className="toggle-button" onClick={() => setIsRegistering(!isRegistering)}>
          {isRegistering ? 'هل لديك حساب؟ تسجيل الدخول' : 'ليس لديك حساب؟ سجل'}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;