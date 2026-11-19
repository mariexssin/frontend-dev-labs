import React, { useState, useEffect } from 'react';
import Light from './Light';
import StatsBar from './StatsBar';
import './TrafficLights.css';

const CYCLE = ['red', 'yellow', 'green', 'yellow'];
const INTERVAL_MS = 1500; // 1.5 секунди на фазу

function TrafficLights() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [isAutomatic, setIsAutomatic] = useState(false);
  const [counts, setCounts] = useState({
    red: 0,
    yellow: 0,
    green: 0,
  });
  const [orientation, setOrientation] = useState('vertical');

  const currentSignal = CYCLE[phaseIndex];
  const totalClicks = counts.red + counts.yellow + counts.green;

  useEffect(() => {
    if (!isAutomatic) {
      return;
    }

    const timerId = setInterval(() => {
      setPhaseIndex((prevIndex) => (prevIndex + 1) % CYCLE.length);
    }, INTERVAL_MS);

    // Очищення: зупиняє таймер при натисканні "Зупинити", зміні залежностей або демонтуванні
    return () => clearInterval(timerId);
  }, [isAutomatic]);

  const handleSelectColor = (color) => {
    if (isAutomatic) return;

    const targetIndex = CYCLE.indexOf(color);
    setPhaseIndex(targetIndex);
    setCounts((prevCounts) => ({
      ...prevCounts,
      [color]: prevCounts[color] + 1,
    }));
  };

  const handleToggleOrientation = () => {
    setOrientation((prev) => (prev === 'vertical' ? 'horizontal' : 'vertical'));
  };

  const handleStartAuto = () => setIsAutomatic(true);
  const handleStopAuto = () => setIsAutomatic(false);

  return (
    <div className="traffic-lights-wrapper">
      <div className={`traffic-lights traffic-lights--${orientation}`}>
        <Light
          color="red"
          isActive={currentSignal === 'red'}
          disabled={isAutomatic}
          onClick={() => handleSelectColor('red')}
        />
        <Light
          color="yellow"
          isActive={currentSignal === 'yellow'}
          disabled={isAutomatic}
          onClick={() => handleSelectColor('yellow')}
        />
        <Light
          color="green"
          isActive={currentSignal === 'green'}
          disabled={isAutomatic}
          onClick={() => handleSelectColor('green')}
        />
      </div>

      <StatsBar
        counts={counts}
        totalClicks={totalClicks}
        currentSignal={currentSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
        onToggleOrientation={handleToggleOrientation}
        onStartAuto={handleStartAuto}
        onStopAuto={handleStopAuto}
      />
    </div>
  );
}

export default TrafficLights;