import React from 'react';
import { Link } from 'react-router';

function HomePage() {
  return (
    <div className="page-card">
      <h1>Лабораторна робота №4: SPA та спільний стан</h1>
      <p className="page-description">
        Односторінковий React-застосунок «Світлофор» із маршрутизацією (React Router)
        та спільним власником стану (TrafficLightsProvider).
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