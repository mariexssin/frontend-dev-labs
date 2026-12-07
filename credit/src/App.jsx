import React from 'react';
import { Routes, Route } from 'react-router';
import AppLayout from './layout/AppLayout';
import HomePage from './pages/HomePage';
import TrafficLightPage from './pages/TrafficLightPage';
import StatsPage from './pages/StatsPage';
import LoginPage from './pages/LoginPage';
import F1TrafficLightPage from './pages/F1TrafficLightPage';
import NotFoundPage from './pages/NotFoundPage';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/traffic-light" element={<TrafficLightPage />} />
        <Route path="/stats" element={<StatsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route
          path="/f1-traffic-light"
          element={
            <ProtectedRoute>
              <F1TrafficLightPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;