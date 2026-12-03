import React from 'react';
import { Link } from 'react-router';

function HomePage() {
  return (
    <div className="page-card">
      <h1>Лабораторна робота №5: Асинхронні дані та GAS API</h1>
      <p className="page-description">
        React SPA зі спільним станом у пам&apos;яті (TrafficLightsProvider) та збереженням
        поточного сигналу в Google Sheets через Google Apps Script Web App.
      </p>
      <div className="page-actions">
        <Link to="/traffic-light" className="primary-link-btn">
          Перейти до керування світлофором
        </Link>
        <Link to="/stats" className="secondary-link-btn">
          Переглянути статистику
        </Link>
      </div>
    </div>
  );
}

export default HomePage;