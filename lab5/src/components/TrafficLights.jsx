import React from 'react';
import Light from './Light';
import StatsBar from './StatsBar';
import './TrafficLights.css';

function TrafficLights({
  currentSignal,
  counts,
  totalClicks,
  orientation,
  isAutomatic,
  onSelectColor,
  onToggleOrientation,
  onStartAuto,
  onStopAuto,
}) {
  return (
    <div className="traffic-lights-wrapper">
      <div className={`traffic-lights traffic-lights--${orientation}`}>
        <Light
          color="red"
          isActive={currentSignal === 'red'}
          disabled={isAutomatic}
          onClick={() => onSelectColor('red')}
        />
        <Light
          color="yellow"
          isActive={currentSignal === 'yellow'}
          disabled={isAutomatic}
          onClick={() => onSelectColor('yellow')}
        />
        <Light
          color="green"
          isActive={currentSignal === 'green'}
          disabled={isAutomatic}
          onClick={() => onSelectColor('green')}
        />
      </div>

      <StatsBar
        counts={counts}
        totalClicks={totalClicks}
        currentSignal={currentSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
        onToggleOrientation={onToggleOrientation}
        onStartAuto={onStartAuto}
        onStopAuto={onStopAuto}
      />
    </div>
  );
}

export default TrafficLights;