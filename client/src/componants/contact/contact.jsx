import React, { useState } from "react";
import axios from "axios";
import './contact.css';
import cont from "/src/assets/contactT.png";

function Contact() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    phone: "",
    message: "",
  });

  const [isSuccess, setIsSuccess] = useState(null);
  const [error, setError] = useState(null);

  // Mettre à jour les données du formulaire
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Gérer la soumission du formulaire
  const handleSubmit = async (event) => {
    event.preventDefault();
  
    try {
      // Envoyer les données à l'API backend
      const response = await axios.post("http://localhost:9000/api/contact/contact", formData);
      console.log('Message envoyé avec succès', response.data);
      
      // Réinitialiser les champs du formulaire
      setFormData({
        firstname: "",
        lastname: "",
        email: "",
        phone: "",
        message: "",
      });
  
      alert('سجل الرسالة بنجاح');
      setIsSuccess(true); // Réponse réussie
      setError(null); // Réinitialiser les erreurs
    } catch (error) {
      console.error('Erreur lors de l\'envoi du message:', error);
      setIsSuccess(false); // Réponse échouée
      setError("Erreur lors de l'envoi du message. Veuillez réessayer plus tard.");
    }
  };
  

  return (
    <div id="cont">
      {/* Titre principal */}
      <h1 className='mn2'>-   لتسجيل اقتراحاتكم أو استفساراتكم-</h1>

      {/* Conteneur principal */}
      <div className="contact-container">
        <div className="contact-left">
          <form onSubmit={handleSubmit}>
            {/* Champs du formulaire */}
            <div className="input-firstname">
              <i className="fas fa-user"></i>
              <input
                type="text"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                placeholder="الاسم"
                required
              />
            </div>
            <div className="input-lastname">
              <i className="fas fa-user"></i>
              <input
                type="text"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                placeholder="اللقب"
                required
              />
            </div>
            <div className="input-email">
              <i className="fas fa-envelope"></i>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="البريد الإلكتروني"
                required
              />
            </div>
            <div className="input-phone">
              <i className="fas fa-phone"></i>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="الهاتف"
                required
              />
            </div>
            <div className="form-textarea">
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="النص *"
                required
              ></textarea>
            </div>
            <button type="submit" className="form-submit">
              <i className="fas fa-paper-plane"></i> إرسال
            </button>
          </form>

          {/* Afficher le message de succès ou d'erreur */}
           
        </div>

        <div className="contact-right">
          <img src={cont} alt="Contact" className="contact-logo" />
        </div>
      </div>
    </div>
  );
}

export default Contact;
