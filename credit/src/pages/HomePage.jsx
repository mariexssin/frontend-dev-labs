import React from 'react';
import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="page-card">
      <h1>Залікова робота: «Світлофор» та «Світлофор F1»</h1>
      <p className="page-description">
        Наскрізний React-проєкт із маршрутизацією, спільним станом, інтеграцією Google Apps Script
        та захищеною сторінкою світлофора Формули-1.
      </p>
      <div className="page-actions">
        <Link to="/traffic-light" className="primary-link-btn">
          Перейти до керування світлофорами
        </Link>
        {isAuthenticated ? (
          <Link to="/f1-traffic-light" className="secondary-link-btn">
            Відкрити «Світлофор F1»
          </Link>
        ) : (
          <Link to="/login" className="secondary-link-btn">
            Увійти для доступу до «Світлофора F1»
          </Link>
        )}
      </div>
    </div>
  );
}

export default HomePage;