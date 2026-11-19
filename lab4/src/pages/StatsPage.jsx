import React from 'react';
import StatsBar from '../components/StatsBar';
import { useTrafficLights } from '../context/TrafficLightsContext';

function StatsPage() {
  const {
    counts,
    totalClicks,
    currentSignal,
    orientation,
    isAutomatic,
  } = useTrafficLights();

  return (
    <div>
      <h1>Статистика роботи світлофора</h1>
      <p className="page-description">
        Дані синхронізуються в реальному часі зі спільного контексту (лічильники, фаза та режим зберігаються під час переходів).
      </p>
      <div className="demo-section">
        <StatsBar
          counts={counts}
          totalClicks={totalClicks}
          currentSignal={currentSignal}
          orientation={orientation}
          isAutomatic={isAutomatic}
          readOnly
        />
      </div>
    </div>
  );
}

export default StatsPage;