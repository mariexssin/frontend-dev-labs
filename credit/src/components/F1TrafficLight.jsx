import React from 'react';
import './F1TrafficLight.css';

function F1TrafficLight({ status }) {
  const isStop = status === 'stop';
  const isStart = status === 'start';

  return (
    <div className="f1-light-box" role="status" aria-label={`Світлофор F1: ${isStop ? 'Стоп' : 'Старт'}`}>
      <div className="f1-light-row">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={`red-${idx}`}
            className={`f1-lamp f1-lamp--red ${isStop ? 'f1-lamp--active' : ''}`}
          />
        ))}
      </div>

      <div className="f1-light-row">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={`green-${idx}`}
            className={`f1-lamp f1-lamp--green ${isStart ? 'f1-lamp--active' : ''}`}
          />
        ))}
      </div>

      <div className={`f1-status-badge ${isStop ? 'f1-status-badge--stop' : 'f1-status-badge--start'}`}>
        {isStop ? 'СТОП' : 'СТАРТ'}
      </div>
    </div>
  );
}

export default F1TrafficLight;