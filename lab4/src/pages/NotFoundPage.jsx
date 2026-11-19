import React from 'react';
import TrafficLights from '../components/TrafficLights';
import { useTrafficLights } from '../context/TrafficLightsContext';

function TrafficLightPage() {
  const {
    currentSignal,
    counts,
    totalClicks,
    orientation,
    isAutomatic,
    selectSignal,
    toggleOrientation,
    startAutomatic,
    stopAutomatic,
  } = useTrafficLights();

  return (
    <div>
      <h1>Керування світлофором</h1>
      <div className="demo-section">
        <TrafficLights
          currentSignal={currentSignal}
          counts={counts}
          totalClicks={totalClicks}
          orientation={orientation}
          isAutomatic={isAutomatic}
          onSelectColor={selectSignal}
          onToggleOrientation={toggleOrientation}
          onStartAuto={startAutomatic}
          onStopAuto={stopAutomatic}
        />
      </div>
    </div>
  );
}

export default TrafficLightPage;