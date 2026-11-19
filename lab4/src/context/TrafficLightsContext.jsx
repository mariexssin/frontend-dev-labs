import React, { createContext, useContext, useState, useEffect } from 'react';

const CYCLE = ['red', 'yellow', 'green', 'yellow'];
const INTERVAL_MS = 1500;

const TrafficLightsContext = createContext(null);

export function TrafficLightsProvider({ children }) {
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

    return () => clearInterval(timerId);
  }, [isAutomatic]);

  const selectSignal = (color) => {
    if (isAutomatic) return;

    const targetIndex = CYCLE.indexOf(color);
    setPhaseIndex(targetIndex);
    setCounts((prevCounts) => ({
      ...prevCounts,
      [color]: prevCounts[color] + 1,
    }));
  };

  const toggleOrientation = () => {
    setOrientation((prev) => (prev === 'vertical' ? 'horizontal' : 'vertical'));
  };

  const startAutomatic = () => setIsAutomatic(true);
  const stopAutomatic = () => setIsAutomatic(false);

  const value = {
    currentSignal,
    counts,
    totalClicks,
    orientation,
    isAutomatic,
    selectSignal,
    toggleOrientation,
    startAutomatic,
    stopAutomatic,
  };

  return (
    <TrafficLightsContext.Provider value={value}>
      {children}
    </TrafficLightsContext.Provider>
  );
}

export function useTrafficLights() {
  const context = useContext(TrafficLightsContext);
  if (!context) {
    throw new Error('useTrafficLights має використовуватися всередині TrafficLightsProvider');
  }
  return context;
}