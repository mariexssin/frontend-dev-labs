import React from 'react';
import TrafficLights from './components/TrafficLights';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Лабораторна робота №3: Автоматичний світлофор</h1>
      
      <div className="demo-section">
        <TrafficLights />
      </div>
    </div>
  );
}

export default App;