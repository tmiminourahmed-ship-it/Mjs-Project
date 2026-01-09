import React from "react";
import { useLocation } from "react-router-dom";
import "./profile.css";

const PageUser = () => {
  const { state } = useLocation();
  const { userInfo } = state || {};

  if (!userInfo) {
    return <p className="login-reminder">الرجاء تسجيل الدخول لعرض الصفحة.</p>;
  }

  return (
    <div className="page-user1">
      <h1 className="welcome-title">مرحبًا، {userInfo.username}!</h1>
      <div className="user-info-container1">
        <div className="user-info-field">
          <div className="field-icon">
            <i className="fas fa-user"></i>
          </div>
          <span className="field-label">معرف المستخدم:</span>
          <span className="field-value">{userInfo.idUser}</span>
        </div>
        <div className="user-info-field">
          <div className="field-icon">
            <i className="fas fa-user"></i>
          </div>
          <span className="field-label">اسم المستخدم:</span>
          <span className="field-value">{userInfo.username}</span>
        </div>
        <div className="user-info-field">
          <div className="field-icon">
            <i className="fas fa-envelope"></i>
          </div>
          <span className="field-label">البريد الإلكتروني:</span>
          <span className="field-value">{userInfo.email}</span>
        </div>
        <div className="user-info-field">
          <div className="field-icon">
            <i className="fas fa-calendar-alt"></i>
          </div>
          <span className="field-label">تاريخ الميلاد:</span>
          <span className="field-value">
            {userInfo.dateOfBirth
              ? new Date(userInfo.dateOfBirth).toLocaleDateString("fr-FR")
              : "غير محدد"}
          </span>
        </div>
         
      </div>
    </div>
  );
};

export default PageUser;
