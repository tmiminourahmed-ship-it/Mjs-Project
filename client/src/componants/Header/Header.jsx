import React, { useState } from 'react';
import './Header.css';
import flagT from '../../assets/flagT.png';
import mjsL from '../../assets/mjsL.jpg';
import { Link } from 'react-scroll';

const Header = () => {
  return (
    <div>
      <header className="header">
        <div  >
          <img src={mjsL} alt="Ministère de la jeunesse et du sport" className="header-logo" />
        </div>

        <div className="header-center">
          <h1 className="header-title">
            <span className="span-text">
              <i className="fas fa-book-open"></i>
            </span>
            كراس الشروط
          </h1>
        </div>

        <div  >
          <img src={flagT} alt="Drapeau de la Tunisie" className="header-flag" />
        </div>
      </header>

      <nav className="navbar">
        <a href="https://www.mjs.tn/index.php/ar/" className="navbar-home">
          <i className="fas fa-arrow-left"></i> الرجوع
        </a>
        <ul className="navbar-list">
          <li>
            <Link 
              to="cont" 
              smooth={true} 
              offset={-50} 
              duration={1500} 
              className="navbar-item"
            >
              تواصلوا معنا 
              <span>&nbsp;&nbsp;
                <i className="fas fa-envelope"></i>
              </span>
            </Link>
          </li>
          <li>
            <Link 
              to="table-us" 
              smooth={true} 
              offset={-50} 
              duration={1500} 
              className="navbar-item"
            >
              كراسات الشروط
              <span>
              &nbsp;&nbsp;
                <i className="fa-solid fa-book"></i>
              </span>
            </Link>
          </li>
          <li>
            <Link 
              to="about-us" 
              smooth={true} 
              offset={-50} 
              duration={1000} 
              className="navbar-item"
            >
              من نحن
              <span>&nbsp;&nbsp;
                <i className="fas fa-users"></i>
              </span>
            </Link>
          </li>
          <li>
            <a href="/" className="navbar-item">
              استقبال&nbsp;&nbsp;
              <i className="fas fa-home"></i>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Header;
